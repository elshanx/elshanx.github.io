import type { Service } from '../lib/types.ts'

export const services: Service[] = [
  {
    name: 'Architecture',
    problem: 'Bank apps were monoliths.',
    work: 'I split them with Webpack 5 Module Federation, so apps share dependencies without version conflicts.',
    result: '75+ micro frontends',
    company: 'PASHA Bank',
  },
  {
    name: 'Design systems',
    problem: 'Front-end engineers needed the same parts.',
    work: 'I architected a typed React component library and documented it in Storybook.',
    result: 'One library for 20+ engineers',
    company: 'PASHA Bank',
  },
  {
    name: 'Leading',
    problem: 'Business clients needed to open accounts online.',
    work: 'I led the front-end of the onboarding app, with multi-step forms and ASAN İmza digital signatures.',
    result: 'Accounts opened fully online',
    company: 'PASHA Bank',
  },
  {
    name: 'Compliance',
    problem: 'Anti-money-laundering reports have strict rules.',
    work: 'I built a validation engine that checks each report against them.',
    result: '17 transaction types covered',
    company: 'AccessBank',
  },
  {
    name: 'Platforms',
    problem: 'The operations platform was legacy MVC.',
    work: 'I migrated it to Angular and added three languages.',
    result: '30+ modules, thousands of daily users',
    company: 'AccessBank',
  },
  {
    name: 'Web3 and checkout',
    problem: 'Wine NFTs needed a way to be bought, sold and redeemed.',
    work: 'I built the smart contract flows, and the card checkout where users redeem NFTs for real bottles.',
    result: 'A wine marketplace with 40+ pages',
    company: 'Zazmic',
  },
]
