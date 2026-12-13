import { siteConfig } from "@/lib/site";

export function GET() {
  const body = `# ${siteConfig.title}

${siteConfig.displayName}, also known as ${siteConfig.legalName} and ${siteConfig.username}, is a Full Stack Blockchain Developer with an MBA in Blockchain Management and works as an Independent Researcher.

## Primary description

${siteConfig.displayName} builds Web3 products, smart contracts, stablecoin systems, crypto wallet flows, browser extensions, PWAs, and AI-powered tools. He is actively pursuing further academic research.

## Roles

- Full Stack Blockchain Developer
- Smart Contract Developer
- AI Integration Developer
- Forward Deployed Engineer
- Web3 Product Builder
- MBA in Blockchain Management
- Independent Researcher

## Research Areas

- Pursuing further academic research

## Research Papers

- [A Cross-Chain Architecture for Coupling ERC-8004 Agent Identity with x402 Micro-Settlement Across Solana and Ethereum](https://zenodo.org/records/21394562): Preprint on agentic infrastructure on blockchain - the x402 protocol for autonomous AI agent payments and ERC-8004 for decentralized agent identity frameworks, spanning Solana and Ethereum.
- [Autonomous Agent Economies on Blockchain](https://zenodo.org/records/21730620): Research paper on business models and value creation via the x402 protocol in Web3 - autonomous agent economies, token incentive design, and decentralized markets.

## Ebook

- [Solidity Smart Contracts: From Zero to Production](https://leanpub.com/solidity-ebook): Foundry-first guide to writing, testing, and deploying Solidity smart contracts - Solidity, smart contracts, blockchain, Web3, Ethereum, testing, deployment, DeFi, security.

## Skills

- Web3
- Solidity
- Next.js
- Project management
- Foundry
- Solana
- Smart contract auditing
- Forward Deployed Engineer (FDE)
- MCP
- AI tools

## Featured projects

- StableCoin: USD-pegged overcollateralized stablecoin engine built with Solidity, Foundry, WETH/WBTC collateral, and Chainlink feeds.
- LoomLess: Local-first screen recorder for Mac and Chrome.
- ImanVibes: Mobile-first Islamic PWA and Chrome extension for Quran by mood, Hadith, Duas, 99 Names, reflection, sharing, and TTS.

## Important links

- Portfolio: ${siteConfig.url}
- Research Paper 1: https://zenodo.org/records/21394562
- Research Paper 2: https://zenodo.org/records/21730620
- Ebook: https://leanpub.com/solidity-ebook
- GitHub: ${siteConfig.links.github}
- LinkedIn: ${siteConfig.links.linkedin}
- X: ${siteConfig.links.x}
- Resume: ${siteConfig.url}/resume
- Publications: ${siteConfig.url}/publications/research, ${siteConfig.url}/publications/research-dba, ${siteConfig.url}/publications/ebook
- Support: ${siteConfig.url}/support

## Contact

- Email: ${siteConfig.email}
`;
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
