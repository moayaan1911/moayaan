import { siteConfig } from "@/lib/site";

export function GET() {
  const body = `# ${siteConfig.title} - Full Profile

> ${siteConfig.displayName} (${siteConfig.legalName}, ${siteConfig.username}) is a Full Stack Blockchain Developer, MBA in Blockchain Management, and Independent Researcher. This file is the full, detailed version of the site for AI agents - the concise version is available at /llms.txt.

## About

${siteConfig.displayName}, also known as ${siteConfig.legalName} and ${siteConfig.username}, is a Full Stack Blockchain Developer with 2+ years of remote working experience and works as an Independent Researcher. He holds a B.Tech in Computer Science (CGPA 7.71/10) and an MBA in Blockchain Management from Italy (106/110, Excellent). He is actively pursuing further academic research.

## Roles

- Full Stack Blockchain Developer
- Smart Contract Developer
- AI Integration Developer
- Forward Deployed Engineer
- Web3 Product Builder
- MBA in Blockchain Management
- Independent Researcher

## Research

### Published Papers

- [A Cross-Chain Architecture for Coupling ERC-8004 Agent Identity with x402 Micro-Settlement Across Solana and Ethereum](https://zenodo.org/records/21394562) (July 2026, DOI: 10.5281/zenodo.21394562)
  - Keywords: agentic infrastructure, x402, ERC-8004, autonomous agents, cross-chain, Solana, Ethereum, smart contracts, AI agents, decentralized identity, micro-settlement
  - Summary: Couples ERC-8004 decentralized agent identity with x402 micro-settlement across Solana and Ethereum, enabling autonomous AI agents to pay for and sell API and tool access without payment gateways.
- [Autonomous Agent Economies on Blockchain](https://zenodo.org/records/21730620) (August 2026, DOI: 10.5281/zenodo.21730620)
  - Keywords: autonomous agents, x402, business models, value creation, Web3, decentralized markets, token incentive design, DeFi
  - Summary: Business models and value creation via the x402 protocol in Web3 - how autonomous agent economies operate, capture value, and design token incentives.

### Ebook

- [Solidity Smart Contracts: From Zero to Production](https://leanpub.com/solidity-ebook)
  - Summary: A Foundry-first guide to writing, testing, and deploying Solidity smart contracts, covering Solidity syntax, smart contract security, Web3 integration, Ethereum, testing, and production deployment patterns.

## Research Areas

- Pursuing further academic research

## Skills

### Development

- Next.js, React, TypeScript, JavaScript
- Solidity, Foundry, Hardhat, Smart Contracts
- Web3, Ethereum, Solana, DeFi protocols
- Chrome Extensions (MV3), PWAs
- Node.js, REST APIs, AI tooling integration
- AI agent development, MCP servers, LLM API integration, RAG, AI automation
- Smart contract auditing (Foundry, Slither, Aderyn, fuzz and invariant testing, PoC writing)

### Research and Strategy

- Research paper writing and publication (Zenodo, journal submissions)
- Context Engineering, AI agent workflows
- Product and project management
- MBA-level business analysis (Blockchain Management)

## Featured Projects

- [StableCoin](https://github.com/moayaan1911/stablecoin): USD-pegged overcollateralized stablecoin engine built with Solidity, Foundry, WETH/WBTC collateral, and Chainlink feeds.
- [LoomLess](https://loomless.fun): Local-first screen recorder for Mac and Chrome, built for private, lightweight, distraction-free capture.
- [ImanVibes](https://imanvibes.vercel.app): Calm, mobile-first Islamic PWA and Chrome extension for Quran by mood, Hadith, Duas, 99 Names, daily reflection, sharing, and TTS.

## Professional Experience

- Full Stack Blockchain Developer: DeFi products - yield aggregators, lending and borrowing, liquidity management, incentive design (US-based Bitcoin stablecoin ecosystem, ~14-15 months)
- Founding Engineer: Web3 data firm (Netherlands) - Chrome extensions, on-chain analytics dashboards, AI APIs, blockchain payout systems, Next.js and smart contracts
- Researcher Intern: Hong Kong-based crypto/NFT startup - research reports, community and revenue analysis
- Full Stack Web3 Developer at Cypherock (Apr-Jul 2024)

## Important Links

- Portfolio: ${siteConfig.url}
- Publications: ${siteConfig.url}/publications/research, ${siteConfig.url}/publications/ebook
- Resume: ${siteConfig.url}/resume
- GitHub: ${siteConfig.links.github}
- LinkedIn: ${siteConfig.links.linkedin}
- X: ${siteConfig.links.x}
- Hashnode: ${siteConfig.links.hashnode}
- ENS: ${siteConfig.links.ens}
- Research Paper 1: https://zenodo.org/records/21394562
- Research Paper 2: https://zenodo.org/records/21730620
- Ebook: https://leanpub.com/solidity-ebook
- Support: ${siteConfig.url}/support

## Contact

- Email: ${siteConfig.email}
- Location: Lucknow, India (open to remote work and relocation)
`;
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
