export const site = {
  name: 'Henry',
  title: 'Henry · AI agents, voice and vision on Azure',
  description:
    'Henry designs and builds production AI systems on Azure: agents, realtime voice, video understanding and LLM applications, plus smart-hardware product work.',
  github: 'https://github.com/henrynn',
};

// Ordered as the data flows: perception → reasoning → action.
export const stations = [
  {
    key: 'audio',
    name: 'Audio',
    role: 'Hear',
    line: 'Realtime voice agents, speech-to-text, meeting intelligence',
    count: 4,
    href: 'https://github.com/henrynn/audio',
  },
  {
    key: 'video',
    name: 'Video',
    role: 'See',
    line: 'Content understanding, face and video analysis',
    count: 1,
    href: 'https://github.com/henrynn/video',
  },
  {
    key: 'llm',
    name: 'LLM',
    role: 'Reason',
    line: 'Code assistant, Dify on Azure, RAG and evaluation',
    count: 2,
    href: 'https://github.com/henrynn/llm',
  },
  {
    key: 'agent',
    name: 'Agent',
    role: 'Act',
    line: 'Orchestration, identity, observability, web grounding',
    count: 8,
    href: 'https://github.com/henrynn/agent',
  },
] as const;

export const selected = [
  {
    name: 'Compliance agents for cross-border investment',
    what: 'A multi-agent MVP that watches regulators, turns updates into candidate rules, assesses investment proposals and flags portfolio impact, with human review at every approval.',
    hub: 'agent',
    href: 'https://github.com/henrynn/agent/tree/main/bank-compliance-agent',
  },
  {
    name: 'Web search for agents, measured',
    what: 'Grounding with Bing, the Web Search Tool and Web IQ wired into the same agent, with latency benchmarks and a comparison report.',
    hub: 'agent',
    href: 'https://github.com/henrynn/agent/tree/main/web-search-benchmark',
  },
  {
    name: 'Realtime voice assistant',
    what: 'A browser voice agent on the Azure AI Foundry Realtime API over WebRTC, with tool calling and a Chinese interface.',
    hub: 'audio',
    href: 'https://github.com/henrynn/audio/tree/main/voice-agent-realtime',
  },
  {
    name: 'Tracing an agent end to end',
    what: 'Application Insights and OpenTelemetry across client, server and dependencies, deployed with Bicep.',
    hub: 'agent',
    href: 'https://github.com/henrynn/agent/tree/main/observability-appinsights',
  },
  {
    name: 'Hybrid local and cloud agents',
    what: 'A GitHub Copilot SDK orchestrator that hands work, checkpoints and memory between a local MCP runtime and a cloud agent.',
    hub: 'agent',
    href: 'https://github.com/henrynn/agent/tree/main/ghcopilot-hybrid-orch',
  },
];
