import Group from '../../../models/Group.js';
import Loan from '../../../models/Loan.js';
import LoanAudit from '../../../models/LoanAudit.js';

class LoanApplicationRepository {
  static findTenantGroup(tenantId, groupId, session) {
    const query = Group.findTenantGroup(tenantId, groupId);
    return session ? query.session(session) : query;
  }

  static async createLoan(data, session) {
    const loan = new Loan(data);
    await loan.save(session ? { session } : undefined);
    return loan;
  }

  static createAudit(data, session) {
    return LoanAudit.logAction({
      ...data,
      session,
    });
  }
}

export default LoanApplicationRepository;
