import React from 'react';
import { useI18n } from '../../i18n/I18nProvider.jsx';
import './OperatingJourney.css';

const JOURNEY_STAGES = Object.freeze([
  { id: 'institution', key: 'stage1', proofGate: false },
  { id: 'groups', key: 'stage2', proofGate: false },
  { id: 'member', key: 'stage3', proofGate: false },
  { id: 'readiness', key: 'stage4', proofGate: false },
  { id: 'financial', key: 'stage5', proofGate: true },
  { id: 'pilot', key: 'stage6', proofGate: false },
]);

/**
 * Read-only explanation of TITech's intended institutional operating sequence.
 * This is deliberately not connected to a client-side completion state: every
 * workflow remains subject to its canonical backend authority and evidence.
 */
export default function OperatingJourney() {
  const { t, direction } = useI18n();

  return (
    <section
      className="titech-operating-journey"
      aria-labelledby="titech-operating-journey-title"
      data-testid="titech-operating-journey"
      dir={direction}
    >
      <header className="titech-operating-journey__header">
        <p className="titech-operating-journey__eyebrow">{t('journey.eyebrow')}</p>
        <h2 id="titech-operating-journey-title">{t('journey.title')}</h2>
        <p>{t('journey.description')}</p>
      </header>

      <ol className="titech-operating-journey__steps">
        {JOURNEY_STAGES.map((stage, index) => (
          <li
            className={`titech-operating-journey__step${stage.proofGate ? ' is-proof-gate' : ''}`}
            key={stage.id}
          >
            <span className="titech-operating-journey__number" aria-hidden="true">
              {index + 1}
            </span>
            <div className="titech-operating-journey__copy">
              <h3>{t(`journey.${stage.key}Title`)}</h3>
              <p>{t(`journey.${stage.key}Detail`)}</p>
              {stage.proofGate ? (
                <span className="titech-operating-journey__proof-label">
                  {t('journey.criticalGate')}
                </span>
              ) : null}
            </div>
          </li>
        ))}
      </ol>

      <p className="titech-operating-journey__disclaimer" role="note">
        {t('journey.disclaimer')}
      </p>
    </section>
  );
}
