
import React from 'react';
import type { FlowchartNodeData } from '../types';
import { ArrowDownIcon } from './icons/ArrowDownIcon';

const flowchartData: FlowchartNodeData[] = [
  { phase: 'START', title: 'LEEILA AI PROJECT', items: [] },
  { phase: 'PHASE 1', title: 'Core Feature Definition', items: ['Define user requirements', 'Identify key features', 'Establish security framework'] },
  { phase: 'PHASE 2', title: 'API Integration', items: ['Integrate national ID systems', 'Connect residence registries', 'Link census databases', 'Interface with tax authorities'] },
  { phase: 'PHASE 3', title: 'Localization', items: ['Implement multi-language support', 'Adapt to regional requirements', 'Configure local data formats'] },
  { phase: 'PHASE 4', title: 'Verification Flows', items: ['Design identity verification process', 'Implement document validation', 'Create biometric verification', 'Build multi-factor authentication'] },
  { phase: 'PHASE 5', title: 'Government Alignment', items: ['Coordinate with government agencies', 'Ensure regulatory compliance', 'Establish data governance', 'Setup inter-agency protocols'] },
  { phase: 'PHASE 6', title: 'Testing & Deployment', items: ['Conduct security audits', 'Perform pilot testing', 'Train administrators', 'Deploy to production'] },
  { phase: 'PHASE 7', title: 'Monitoring & Maintenance', items: ['Monitor system performance', 'Handle user support', 'Apply security updates', 'Continuous improvement'] },
  { phase: 'END', title: 'LEEILA AI OPERATIONAL', items: [] },
];

const FlowchartNode: React.FC<{ node: FlowchartNodeData }> = ({ node }) => (
  <div className="bg-gray-800/50 border border-teal-500/20 rounded-lg shadow-lg shadow-teal-900/10 p-4 w-full md:w-96 text-center transition-all duration-300 hover:border-teal-400 hover:shadow-teal-700/20">
    <h3 className="font-bold text-teal-400 text-sm uppercase tracking-widest">{node.phase}</h3>
    <p className="font-semibold text-lg text-white mt-1">{node.title}</p>
    {node.items.length > 0 && (
      <ul className="mt-3 text-left text-sm text-gray-300 list-disc list-inside space-y-1">
        {node.items.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    )}
  </div>
);

const Flowchart: React.FC = () => {
  return (
    <section id="flowchart">
      <h2 className="text-3xl font-bold text-center text-white mb-2">Implementation Flowchart</h2>
      <p className="text-center text-gray-400 mb-12">A step-by-step overview of the LEEILA AI delivery lifecycle.</p>
      <div className="flex flex-col items-center space-y-8">
        {flowchartData.map((node, index) => (
          <React.Fragment key={node.phase}>
            <FlowchartNode node={node} />
            {index < flowchartData.length - 1 && (
              <ArrowDownIcon className="w-8 h-8 text-teal-600" />
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default Flowchart;
