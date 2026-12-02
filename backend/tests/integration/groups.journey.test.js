import assert from "node:assert/strict";
import { createRequire } from "node:module";
import {
  afterAll,
  beforeAll,
  beforeEach,
  test,
} from "@jest/globals";
import express from "express";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import request from "supertest";
import { User } from "../../models/User.js";
import Group from "../../models/Group.js";
import Loan from "../../models/Loan.js";
import LoanAudit from "../../models/LoanAudit.js";
import TenantInvitation from "../../models/TenantInvitation.js";
import Tenant from "../../models/Tenant.js";

const require = createRequire(import.meta.url);
const { MongoMemoryReplSet } = require("mongodb-memory-server");

const TEST_JWT_SECRET =
  process.env.TEST_JWT_SECRET || "titech-test-secret-authentication";
process.env.JWT_SECRET = TEST_JWT_SECRET;
process.env.ACCESS_TOKEN_SECRET = TEST_JWT_SECRET;
process.env.TITECH_AUTH_ALLOW_LOCALHOST_RATE_LIMIT_BYPASS = "true";

const { default: routeRegistry } = await import("../../routes/index.js");
const app = express();
app.use(express.json());
app.use(cookieParser());
routeRegistry.registerRoutes(app);
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  return res.status(error.statusCode || error.status || 500).json({
    success: false,
    code: error.code || "ERR_INTERNAL",
    message: error.message,
  });
});

const TEST_DATABASE_NAME = "titech_group_journey_test";
let testMongoUri = process.env.TEST_MONGO_URI || null;
let mongoReplicaSet = null;
const PASSWORD = "SecurePassword123!";

function getAccessToken(response) {
  return (
    response.body?.token ||
    response.body?.accessToken ||
    response.body?.data?.token ||
    response.body?.data?.accessToken
  );
}

function assertIsolatedTestDatabase(uri) {
  const databaseName = decodeURIComponent(
    new URL(uri).pathname.replace(/^\/+/, "")
  );
  if (!/(?:^|[_-])(?:test|tests|testing)(?:$|[_-])/i.test(databaseName)) {
    throw new Error(
      "Group journey tests require a database name containing a test marker."
    );
  }
}

beforeAll(async () => {
  if (
    /production/i.test(process.env.NODE_ENV || "") &&
    !process.env.ALLOW_PRODUCTION_TEST_DATABASE
  ) {
    throw new Error("Refusing to run group journey tests in production.");
  }
  if (!testMongoUri) {
    mongoReplicaSet = new MongoMemoryReplSet({
      replSet: { count: 1, dbName: TEST_DATABASE_NAME },
      instanceOpts: [{ launchTimeout: 60_000 }],
    });
    await mongoReplicaSet.start();
    testMongoUri = mongoReplicaSet.getUri(TEST_DATABASE_NAME);
  }
  assertIsolatedTestDatabase(testMongoUri);
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(testMongoUri);
  }
  const topology = await mongoose.connection.db.admin().command({ hello: 1 });
  if (!topology.setName) {
    throw new Error(
      "Group journey tests require a transaction-capable MongoDB replica set. Set TEST_MONGO_URI to an isolated replica-set database or leave it unset to use the in-memory replica set.",
    );
  }
});

afterAll(async () => {
  try {
    if (mongoose.connection.readyState === 1 && mongoose.connection.db) {
      await mongoose.connection.db.dropDatabase();
    }
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
    await mongoReplicaSet?.stop();
  }
});

beforeEach(async () => {
  await Promise.all([
    User.deleteMany({}),
    Group.deleteMany({}),
    Loan.collection.deleteMany({}),
    LoanAudit.collection.deleteMany({}),
    TenantInvitation.deleteMany({}),
    Tenant.deleteMany({}),
  ]);
});

test("tenant admin invite enables signup, login, create, join, logout, and refresh revocation", async () => {
  const tenantId = new mongoose.Types.ObjectId();
  await Tenant.create({
    _id: tenantId,
    tenantId: String(tenantId),
    name: "Group Journey Tenant",
    slug: `group-journey-${tenantId}`,
    status: "ACTIVE",
  });
  const adminEmail = `group-admin-${Date.now()}@titech.test`;
  const admin = await User.create({
    name: "Tenant Administrator",
    email: adminEmail,
    password: PASSWORD,
    tenantId,
    role: "tenant_admin",
    isVerified: true,
  });

  const adminLogin = await request(app)
    .post("/api/auth/login")
    .send({ email: adminEmail, password: PASSWORD });
  assert.equal(adminLogin.status, 200);
  const adminToken = getAccessToken(adminLogin);
  assert.ok(adminToken);

  const invitationResponse = await request(app)
    .post("/api/auth/tenant-invitations")
    .set("Authorization", `Bearer ${adminToken}`)
    .send({ maxUses: 3, expiresInHours: 48 });
  assert.equal(invitationResponse.status, 201);
  const inviteCode = invitationResponse.body.invitation.code;
  assert.equal(invitationResponse.body.invitation.maxUses, 3);

  const primaryEmail = `group-owner-${Date.now()}@titech.test`;
  const primaryRegistration = await request(app)
    .post("/api/auth/register")
    .send({
      email: primaryEmail,
      name: "Group Owner",
      password: PASSWORD,
      tenantInviteCode: inviteCode,
    });
  assert.equal(
    primaryRegistration.status,
    201,
    JSON.stringify(primaryRegistration.body)
  );
  assert.equal(
    String(primaryRegistration.body.user.tenantId),
    String(tenantId)
  );

  const memberEmail = `group-member-${Date.now()}@titech.test`;
  const memberRegistration = await request(app)
    .post("/api/auth/register")
    .send({
      email: memberEmail,
      name: "Group Member",
      password: PASSWORD,
      tenantInviteCode: inviteCode,
    });
  assert.equal(memberRegistration.status, 201);

    await User.updateMany(
      { email: { $in: [primaryEmail, memberEmail] } },
      {
        $set: {
          isVerified: true,
          emailVerifiedAt: new Date(),
          status: "active",
          isActive: true,
        },
      }
    );

  const ownerLogin = await request(app)
    .post("/api/auth/login")
    .send({ email: primaryEmail, password: PASSWORD });
    assert.equal(ownerLogin.status, 200, JSON.stringify(ownerLogin.body));
  const ownerToken = getAccessToken(ownerLogin);
  assert.ok(ownerToken);

  const memberCannotCreate = await request(app)
    .post("/api/v1/groups")
    .set("Authorization", `Bearer ${ownerToken}`)
    .send({ name: "Unauthorized Group", type: "community", description: "Must be denied", members: [] });
  assert.equal(memberCannotCreate.status, 403);

  const createResponse = await request(app)
    .post("/api/v1/groups")
    .set("Authorization", `Bearer ${adminToken}`)
    .send({
      name: "End-to-End Savings Circle",
      type: "savings",
      description: "Signup to group membership journey",
      members: [],
    });
  assert.equal(createResponse.status, 201);
  const groupId =
    createResponse.body.groupId || createResponse.body.data?.id;
  assert.ok(mongoose.Types.ObjectId.isValid(groupId));

  const vslaCreateResponse = await request(app)
    .post("/api/v1/groups")
    .set("Authorization", `Bearer ${adminToken}`)
    .send({
      name: "End-to-End VSLA Classification",
      type: "vsla",
      description: "Classification contract only; no lending capability is enabled.",
      members: [],
    });
  assert.equal(vslaCreateResponse.status, 201, JSON.stringify(vslaCreateResponse.body));
  const persistedVsla = await Group.findTenantGroup(
    tenantId,
    vslaCreateResponse.body.groupId || vslaCreateResponse.body.data?.id,
  );
  assert.equal(persistedVsla?.type, "vsla");
  assert.equal(persistedVsla?.capabilities?.lending, false);

  const invitationGroupKey = `group-create-e2e-${new mongoose.Types.ObjectId()}`;
  const invitationGroupPayload = {
    name: "Group Creation with Pending Invitations",
    type: "savings",
    description: "Atomic group creation and in-app invitations E2E.",
    members: [
      { email: primaryEmail, role: "member" },
      { email: memberEmail, role: "treasurer" },
    ],
  };
  const invitationGroupResponse = await request(app)
    .post("/api/v1/groups")
    .set("Authorization", `Bearer ${adminToken}`)
    .set("Idempotency-Key", invitationGroupKey)
    .set("X-Request-ID", invitationGroupKey)
    .send(invitationGroupPayload);
  assert.equal(invitationGroupResponse.status, 201, JSON.stringify(invitationGroupResponse.body));
  assert.equal(invitationGroupResponse.body.invitedCount, 2);
  assert.equal(invitationGroupResponse.body.invitationSummary.pending, 2);
  assert.equal(invitationGroupResponse.body.invitationSummary.accepted, 0);
  assert.equal(invitationGroupResponse.body.invitationSummary.externalNotificationsSent, 0);

  const persistedInvitationGroup = await Group.findTenantGroup(
    tenantId,
    invitationGroupResponse.body.groupId,
  );
  assert.ok(persistedInvitationGroup);
  assert.equal(
    persistedInvitationGroup.getMembership(primaryRegistration.body.user.id)?.membershipStatus,
    "pending",
  );
  assert.equal(
    persistedInvitationGroup.getMembership(memberRegistration.body.user.id)?.membershipStatus,
    "pending",
  );
  assert.equal(
    persistedInvitationGroup.getMembership(memberRegistration.body.user.id)?.role,
    "treasurer",
  );

  const invitationGroupReplay = await request(app)
    .post("/api/v1/groups")
    .set("Authorization", `Bearer ${adminToken}`)
    .set("Idempotency-Key", invitationGroupKey)
    .set("X-Request-ID", invitationGroupKey)
    .send(invitationGroupPayload);
  assert.equal(invitationGroupReplay.status, 200, JSON.stringify(invitationGroupReplay.body));
  assert.equal(invitationGroupReplay.body.idempotentReplay, true);
  assert.equal(invitationGroupReplay.body.groupId, invitationGroupResponse.body.groupId);

  const memberLogin = await request(app)
    .post("/api/auth/login")
    .send({ email: memberEmail, password: PASSWORD });
  assert.equal(memberLogin.status, 200);
  const memberToken = getAccessToken(memberLogin);

  const pendingMemberBalance = await request(app)
    .get(`/api/v1/group-wallets/${groupId}/balance`)
    .set("Authorization", `Bearer ${memberToken}`);
  assert.equal(pendingMemberBalance.status, 403);

  const availableGroups = await request(app)
    .get("/api/groups")
    .set("Authorization", `Bearer ${memberToken}`)
  assert.equal(availableGroups.status, 200);
  assert.equal(
    availableGroups.body.data.some(
      (group) => String(group.id || group._id) === String(groupId)
    ),
    true
  );

  const joinResponse = await request(app)
    .post(`/api/v1/groups/join/${groupId}`)
    .set("Authorization", `Bearer ${memberToken}`)
    .send({});
  assert.equal(joinResponse.status, 202);
  assert.equal(joinResponse.body.membershipStatus, "pending");

  let persistedGroup = await Group.findTenantGroup(tenantId, groupId);
  assert.ok(persistedGroup);
  assert.equal(persistedGroup.hasMember(memberLogin.body.user.id), false);
  assert.equal(
    persistedGroup.getMembership(memberLogin.body.user.id)?.membershipStatus,
    "pending"
  );
  const creatorMembership = persistedGroup.getMembership(admin._id);
  assert.equal(creatorMembership?.role, "group_admin");
  assert.equal(creatorMembership?.membershipStatus, "active");

  const pendingRequests = await request(app)
    .get(`/api/groups/${groupId}/membership-requests`)
    .set("Authorization", `Bearer ${adminToken}`);
  assert.equal(pendingRequests.status, 200, JSON.stringify(pendingRequests.body));
  assert.equal(pendingRequests.body.count, 1);
  assert.equal(String(pendingRequests.body.data[0].userId), String(memberLogin.body.user.id));

  const memberCannotApprove = await request(app)
    .patch(`/api/groups/${groupId}/members/${memberLogin.body.user.id}`)
    .set("Authorization", `Bearer ${memberToken}`)
    .send({ action: "approve" });
  assert.equal(memberCannotApprove.status, 403);

  const approval = await request(app)
    .patch(`/api/groups/${groupId}/members/${memberLogin.body.user.id}`)
    .set("Authorization", `Bearer ${adminToken}`)
    .send({ action: "approve" });
  assert.equal(approval.status, 200, JSON.stringify(approval.body));
  persistedGroup = await Group.findTenantGroup(tenantId, groupId);
  assert.equal(persistedGroup.hasMember(memberLogin.body.user.id), true);
  assert.equal(
    persistedGroup.getMembership(memberLogin.body.user.id)?.membershipStatus,
    "active"
  );

  const nonMemberLoanApplication = await request(app)
    .post("/api/v1/loans/apply")
    .set("Authorization", `Bearer ${memberToken}`)
    .set("Idempotency-Key", `loan-nonmember-${new mongoose.Types.ObjectId()}`)
    .send({
      groupId: vslaCreateResponse.body.groupId || vslaCreateResponse.body.data?.id,
      amount: 50000,
    });
  assert.equal(nonMemberLoanApplication.status, 403, JSON.stringify(nonMemberLoanApplication.body));
  assert.equal(nonMemberLoanApplication.body.code, "LOAN_APPLICATION_MEMBERSHIP_REQUIRED");

  const loanApplicationKey = `loan-application-${new mongoose.Types.ObjectId()}`;
  const loanApplicationRequest = {
    groupId,
    amount: 50000,
    purpose: "EMERGENCY",
    repaymentPeriodMonths: 4,
    description: "Isolated loan application journey",
  };
  const loanApplication = await request(app)
    .post("/api/v1/loans/apply")
    .set("Authorization", `Bearer ${memberToken}`)
    .set("Idempotency-Key", loanApplicationKey)
    .send(loanApplicationRequest);
  assert.equal(loanApplication.status, 201, JSON.stringify(loanApplication.body));
  assert.equal(loanApplication.body.data.status, "pending");
  assert.equal(loanApplication.body.data.creditDecision, "PENDING");
  assert.equal(loanApplication.body.data.amount, 50000);

  const storedLoanApplication = await Loan.findById(loanApplication.body.data.loanId);
  assert.ok(storedLoanApplication);
  assert.equal(String(storedLoanApplication.tenantId), String(tenantId));
  assert.equal(String(storedLoanApplication.user), String(memberLogin.body.user.id));
  assert.equal(String(storedLoanApplication.group), String(groupId));
  assert.equal(storedLoanApplication.status, "pending");
  assert.equal(storedLoanApplication.creditDecision, "PENDING");

  const loanAudit = await LoanAudit.findOne({
    tenantId,
    idempotencyKey: loanApplicationKey,
  });
  assert.ok(loanAudit);
  assert.equal(loanAudit.action, "loan_applied");
  assert.equal(String(loanAudit.loan), String(storedLoanApplication._id));

  const loanReplay = await request(app)
    .post("/api/v1/loans/apply")
    .set("Authorization", `Bearer ${memberToken}`)
    .set("Idempotency-Key", loanApplicationKey)
    .send(loanApplicationRequest);
  assert.equal(loanReplay.status, 201);
  assert.equal(loanReplay.headers["x-idempotent-replay"], "true");
  assert.equal(loanReplay.body.data.loanId, loanApplication.body.data.loanId);

  const loanIdempotencyConflict = await request(app)
    .post("/api/v1/loans/apply")
    .set("Authorization", `Bearer ${memberToken}`)
    .set("Idempotency-Key", loanApplicationKey)
    .send({ ...loanApplicationRequest, amount: 51000 });
  assert.equal(loanIdempotencyConflict.status, 409);
  assert.equal(loanIdempotencyConflict.body.code, "IDEMPOTENCY_KEY_REUSED_WITH_DIFFERENT_REQUEST");
  assert.equal(await Loan.countDocuments({ tenantId: String(tenantId) }), 1);

  const authorizedGroupBalance = await request(app)
    .get(`/api/v1/group-wallets/${groupId}/balance`)
    .set("Authorization", `Bearer ${memberToken}`);
  // Ordinary membership does not grant access to group financial records.
  assert.equal(authorizedGroupBalance.status, 403, JSON.stringify(authorizedGroupBalance.body));

  const tenantAdminGroupBalance = await request(app)
    .get(`/api/v1/group-wallets/${groupId}/balance`)
    .set("Authorization", `Bearer ${adminToken}`);
  // The group is found and the authorized administrator passes finance RBAC,
  // but no canonical group-to-account mapping currently exists. Do not invent
  // a zero balance by summing both sides of a double-entry journal.
  assert.equal(tenantAdminGroupBalance.status, 503, JSON.stringify(tenantAdminGroupBalance.body));

  const tenantAdminGroupLedger = await request(app)
    .get(`/api/v1/group-wallets/${groupId}/ledger`)
    .set("Authorization", `Bearer ${adminToken}`);
  assert.equal(tenantAdminGroupLedger.status, 503, JSON.stringify(tenantAdminGroupLedger.body));

  const contributionCapabilities = await request(app)
    .get(`/api/v1/groups/${groupId}/contributions/capabilities`)
    .set("Authorization", `Bearer ${adminToken}`);
  assert.equal(contributionCapabilities.status, 200, JSON.stringify(contributionCapabilities.body));
  assert.equal(contributionCapabilities.body.available, false);
  assert.equal(contributionCapabilities.body.status, "NOT_CONFIGURED");
  assert.equal(contributionCapabilities.body.productionInitiationEnabled, false);

  const contributionInstruction = await request(app)
    .post(`/api/v1/groups/${groupId}/contributions/instructions`)
    .set("Authorization", `Bearer ${memberToken}`)
    .send({ amountMinor: 10000, currency: "UGX", consent: true });
  assert.equal(contributionInstruction.status, 503, JSON.stringify(contributionInstruction.body));
  assert.equal(contributionInstruction.body.code, "GROUP_CONTRIBUTION_NOT_CONFIGURED");
  assert.equal(contributionInstruction.body.details?.noInstructionCreated, true);

  const rejectedEmail = `group-rejected-${Date.now()}@titech.test`;
  const rejectedRegistration = await request(app)
    .post("/api/auth/register")
    .send({
      email: rejectedEmail,
      name: "Applicant for Rejection",
      password: PASSWORD,
      tenantInviteCode: inviteCode,
    });
  assert.equal(rejectedRegistration.status, 201, JSON.stringify(rejectedRegistration.body));
  await User.updateOne(
    { email: rejectedEmail },
    {
      $set: {
        isVerified: true,
        emailVerifiedAt: new Date(),
        status: "active",
        isActive: true,
      },
    }
  );
  const rejectedLogin = await request(app)
    .post("/api/auth/login")
    .send({ email: rejectedEmail, password: PASSWORD });
  assert.equal(rejectedLogin.status, 200);
  const rejectedToken = getAccessToken(rejectedLogin);
  const rejectedGroupBalance = await request(app)
    .get(`/api/v1/group-wallets/${groupId}/balance`)
    .set("Authorization", `Bearer ${rejectedToken}`);
  assert.equal(rejectedGroupBalance.status, 403);

  const rejectedJoin = await request(app)
    .post(`/api/groups/join/${groupId}`)
    .set("Authorization", `Bearer ${rejectedToken}`)
    .send({});
  assert.equal(rejectedJoin.status, 202, JSON.stringify(rejectedJoin.body));

  const rejection = await request(app)
    .patch(`/api/groups/${groupId}/members/${rejectedLogin.body.user.id}`)
    .set("Authorization", `Bearer ${adminToken}`)
    .send({ action: "reject" });
  assert.equal(rejection.status, 200, JSON.stringify(rejection.body));
  persistedGroup = await Group.findTenantGroup(tenantId, groupId);
  assert.equal(persistedGroup.hasMember(rejectedLogin.body.user.id), false);
  assert.equal(
    persistedGroup.getMembership(rejectedLogin.body.user.id)?.membershipStatus,
    "rejected"
  );

  const invalidMemberId = await request(app)
    .patch(`/api/groups/${groupId}/members/not-a-mongodb-id`)
    .set("Authorization", `Bearer ${adminToken}`)
    .send({ action: "approve" });
  assert.equal(invalidMemberId.status, 400);

  const duplicateJoin = await request(app)
    .post(`/api/groups/join/${groupId}`)
    .set("Authorization", `Bearer ${memberToken}`)
    .send({});
  assert.equal(duplicateJoin.status, 409);

  const refreshCookie = memberLogin.headers["set-cookie"]?.find((cookie) =>
    /^refreshToken=/i.test(cookie)
  );
  assert.ok(refreshCookie);
  const refreshCookieHeader = refreshCookie.split(";")[0];
  const logoutResponse = await request(app)
    .post("/api/auth/logout")
    .set("Cookie", refreshCookieHeader);
  assert.equal(logoutResponse.status, 200);
  assert.equal(logoutResponse.body.success, true);
  assert.equal(logoutResponse.body.serverRevocationConfirmed, true);

  const refreshAfterLogout = await request(app)
    .post("/api/auth/refresh")
    .set("Cookie", refreshCookieHeader);
  assert.equal(refreshAfterLogout.status, 401);

  const wrongTenantId = new mongoose.Types.ObjectId();
  await Tenant.create({
    _id: wrongTenantId,
    tenantId: String(wrongTenantId),
    name: "Separate Group Journey Tenant",
    slug: `group-cross-tenant-${wrongTenantId}`,
    status: "ACTIVE",
  });
  const wrongTenantUser = await User.create({
    name: "Different Tenant User",
    email: `other-tenant-${Date.now()}@titech.test`,
    password: PASSWORD,
    tenantId: wrongTenantId,
  });
  const wrongTenantToken = jwt.sign(
    {
      sub: String(wrongTenantUser._id),
      id: String(wrongTenantUser._id),
      userId: String(wrongTenantUser._id),
      tenantId: String(wrongTenantId),
      role: "user",
      securityVersion: Number(wrongTenantUser.security?.securityVersion || 1),
      sessionVersion: Number(wrongTenantUser.sessionMetrics?.sessionVersion || 1),
      user: {
        id: String(wrongTenantUser._id),
        tenantId: String(wrongTenantId),
        role: "user",
        securityVersion: Number(wrongTenantUser.security?.securityVersion || 1),
        sessionVersion: Number(wrongTenantUser.sessionMetrics?.sessionVersion || 1),
      },
    },
    TEST_JWT_SECRET,
    { algorithm: "HS256", expiresIn: "5m" }
  );
  const crossTenantJoin = await request(app)
    .post(`/api/v1/groups/join/${groupId}`)
    .set("Authorization", `Bearer ${wrongTenantToken}`)
    .send({});
  assert.equal(crossTenantJoin.status, 404);

  const crossTenantRequestRead = await request(app)
    .get(`/api/groups/${groupId}/membership-requests`)
    .set("Authorization", `Bearer ${wrongTenantToken}`);
  assert.equal(crossTenantRequestRead.status, 404);

  const crossTenantGroupBalance = await request(app)
    .get(`/api/v1/group-wallets/${groupId}/balance`)
    .set("Authorization", `Bearer ${wrongTenantToken}`);
  assert.equal(crossTenantGroupBalance.status, 404);

  const crossTenantModeration = await request(app)
    .patch(`/api/groups/${groupId}/members/${memberLogin.body.user.id}`)
    .set("Authorization", `Bearer ${wrongTenantToken}`)
    .send({ action: "approve" });
  assert.equal(crossTenantModeration.status, 403);

  const storedInvitation = await TenantInvitation.findOne({
    tenantId,
  }).select("+codeHash");
  assert.ok(storedInvitation);
  assert.notEqual(storedInvitation.codeHash, inviteCode);
  assert.equal(storedInvitation.uses, 3);
  assert.ok(admin._id);
}, 120000);

test("group invitation batches preserve partial success, classify members independently, and accept once", async () => {
  const tenantId = new mongoose.Types.ObjectId();
  await Tenant.create({
    _id: tenantId,
    tenantId: String(tenantId),
    name: "Group Invitation Tenant",
    slug: `group-invitation-${tenantId}`,
    status: "ACTIVE",
  });
  const suffix = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const admin = await User.create({
    name: "Invitation Batch Administrator",
    email: `batch-admin-${suffix}@titech.test`,
    password: PASSWORD,
    tenantId,
    role: "tenant_admin",
    status: "active",
    isActive: true,
    isVerified: true,
  });
  const eligible = await User.create({
    name: "Eligible Institution Member",
    email: `eligible-${suffix}@titech.test`,
    password: PASSWORD,
    tenantId,
    role: "member",
    status: "active",
    isActive: true,
    isVerified: true,
  });
  const inactive = await User.create({
    name: "Inactive Institution Member",
    email: `inactive-${suffix}@titech.test`,
    password: PASSWORD,
    tenantId,
    role: "member",
    status: "suspended",
    isActive: false,
    isVerified: true,
  });

  const tokenFor = (user) => jwt.sign({
    sub: String(user._id),
    id: String(user._id),
    userId: String(user._id),
    tenantId: String(user.tenantId),
    role: user.role,
    securityVersion: Number(user.security?.securityVersion || 1),
    sessionVersion: Number(user.sessionMetrics?.sessionVersion || 1),
    user: {
      id: String(user._id),
      tenantId: String(user.tenantId),
      role: user.role,
      securityVersion: Number(user.security?.securityVersion || 1),
      sessionVersion: Number(user.sessionMetrics?.sessionVersion || 1),
    },
  }, TEST_JWT_SECRET, { algorithm: "HS256", expiresIn: "5m" });

  const adminToken = tokenFor(admin);
  const create = await request(app)
    .post("/api/v1/groups")
    .set("Authorization", `Bearer ${adminToken}`)
    .send({ name: `Invitation Batch ${suffix}`, type: "community", description: "Partial invitation success test", members: [] });
  assert.equal(create.status, 201, JSON.stringify(create.body));
  const groupId = create.body.groupId || create.body.data?.id;

  const groupAdmin = await User.create({
    name: "Delegated Group Administrator",
    email: `group-admin-${suffix}@titech.test`,
    password: PASSWORD,
    tenantId,
    role: "member",
    status: "active",
    isActive: true,
    isVerified: true,
  });
  const groupAdminToken = tokenFor(groupAdmin);
  const groupBeforeDelegation = await Group.findTenantGroup(tenantId, groupId);
  groupBeforeDelegation.addMember(groupAdmin._id, {
    role: "group_admin",
    invitationStatus: "accepted",
    membershipStatus: "active",
    membershipOrigin: "owner",
  });
  groupBeforeDelegation.appendAudit({ action: "member_added", userId: admin._id });
  await groupBeforeDelegation.save();

  const beforeCount = await User.countDocuments({ tenantId });
  const batch = await request(app)
    .post(`/api/v1/groups/${groupId}/send-invitations`)
    .set("Authorization", `Bearer ${groupAdminToken}`)
    .send({ members: [
      { email: eligible.email, role: "treasurer" },
      { email: `not-onboarded-${suffix}@titech.test`, role: "member" },
      { email: inactive.email, role: "member" },
      { email: eligible.email, role: "member" },
    ] });

  assert.equal(batch.status, 200, JSON.stringify(batch.body));
  assert.equal(batch.body.invitedCount, 1);
  assert.equal(batch.body.summary.created, 1);
  assert.equal(batch.body.summary.onboardingRequired, 1);
  assert.equal(batch.body.results[0].status, "CREATED");
  assert.equal(batch.body.results[1].status, "ONBOARDING_REQUIRED");
  assert.equal(batch.body.results[2].status, "INSTITUTION_MEMBERSHIP_INACTIVE");
  assert.equal(batch.body.results[3].status, "DUPLICATE_IN_BATCH");
  assert.equal(await User.countDocuments({ tenantId }), beforeCount, "invitation flow must not fabricate a missing user account");

  const groupAdminMembershipQueue = await request(app)
    .get(`/api/groups/${groupId}/membership-requests`)
    .set("Authorization", `Bearer ${groupAdminToken}`);
  assert.equal(groupAdminMembershipQueue.status, 200, JSON.stringify(groupAdminMembershipQueue.body));

  const persisted = await Group.findTenantGroup(tenantId, groupId);
  assert.equal(persisted.memberRoles.filter((entry) => String(entry.userId) === String(eligible._id)).length, 1);
  assert.equal(persisted.getMembership(eligible._id)?.membershipStatus, "pending");
  assert.equal(persisted.getMembership(eligible._id)?.role, "treasurer");

  const repeated = await request(app)
    .post(`/api/v1/groups/${groupId}/send-invitations`)
    .set("Authorization", `Bearer ${adminToken}`)
    .send({ members: [{ email: eligible.email, role: "treasurer" }] });
  assert.equal(repeated.status, 200, JSON.stringify(repeated.body));
  assert.equal(repeated.body.invitedCount, 0);
  assert.equal(repeated.body.results[0].status, "ALREADY_INVITED");
  assert.equal((await Group.findTenantGroup(tenantId, groupId)).memberRoles.filter((entry) => String(entry.userId) === String(eligible._id)).length, 1);

  const accepted = await request(app)
    .post(`/api/v1/groups/${groupId}/accept-invitation`)
    .set("Authorization", `Bearer ${tokenFor(eligible)}`)
    .send({});
  assert.equal(accepted.status, 200, JSON.stringify(accepted.body));
  const afterAccept = await Group.findTenantGroup(tenantId, groupId);
  assert.equal(afterAccept.getMembership(eligible._id)?.membershipStatus, "active");
  assert.equal(afterAccept.getMembership(eligible._id)?.invitationStatus, "accepted");
}, 60000);
