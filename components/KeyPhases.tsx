
import React from 'react';
import type { KeyPhaseData } from '../types';

const phasesData: KeyPhaseData[] = [
    { phase: '1', title: 'Core Feature Definition', items: ['Define comprehensive user requirements and use cases', 'Identify essential platform features and functionalities', 'Establish robust security framework and protocols'] },
    { phase: '2', title: 'API Integration', items: ['Integrate with national identity verification systems', 'Connect to residence registration databases', 'Link census data systems for demographic information', 'Interface with tax authority databases for verification'] },
    { phase: '3', title: 'Localization', items: ['Implement multi-language support for diverse populations', 'Adapt platform to regional regulatory requirements', 'Configure local data formats and standards'] },
    { phase: '4', title: 'Verification Flows', items: ['Design comprehensive identity verification process', 'Implement document validation mechanisms', 'Create biometric verification systems', 'Build multi-factor authentication protocols'] },
    { phase: '5', title: 'Government Alignment', items: ['Coordinate with relevant government agencies', 'Ensure full regulatory compliance', 'Establish data governance frameworks', 'Setup inter-agency communication protocols'] },
    { phase: '6', title: 'Testing & Deployment', items: ['Conduct thorough security audits', 'Perform extensive pilot testing', 'Train system administrators and staff', 'Execute phased production deployment'] },
    { phase: '7', title: 'Monitoring & Maintenance', items: ['Monitor system performance continuously', 'Provide ongoing user support services', 'Apply regular security updates and patches', 'Implement continuous improvement processes'] },
];

const KeyPhaseCard: React.FC<{ phase: KeyPhaseData }> = ({ phase }) => (
    <div className="bg-gray-800/50 border border-teal-500/20 rounded-lg p-6 transform transition-transform duration-300 hover:-translate-y-1">
        <div className="flex items-center mb-4">
            <span className="flex items-center justify-center h-10 w-10 rounded-full bg-teal-500/10 text-teal-400 font-bold text-lg border border-teal-500/30">
                {phase.phase}
            </span>
            <h3 className="ml-4 text-xl font-semibold text-white">{phase.title}</h3>
        </div>
        <ul className="space-y-2 pl-2">
            {phase.items.map((item, index) => (
                <li key={index} className="flex items-start">
                    <span className="text-teal-400 mr-3 mt-1">&#10003;</span>
                    <span className="text-gray-300">{item}</span>
                </li>
            ))}
        </ul>
    </div>
);

const KeyPhases: React.FC = () => {
  return (
    <section id="key-phases">
      <h2 className="text-3xl font-bold text-center text-white mb-2">Key Implementation Phases</h2>
      <p className="text-center text-gray-400 mb-12">Detailed breakdown of each critical stage in the LEEILA AI program.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {phasesData.map(phase => <KeyPhaseCard key={phase.phase} phase={phase} />)}
      </div>
    </section>
  );
};

export default KeyPhases;
