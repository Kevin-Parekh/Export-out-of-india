![Export Out Of India](.github/card.svg)

# Export Out Of India

Export advisory platform on Cloudflare Pages, Functions and D1.

[Live site](https://exportoutofindia.com) | [All projects](https://github.com/Kevin-Parekh/) | [LinkedIn](https://www.linkedin.com/in/kevin-parekh-a425013b2/)

## Overview

The site behind exportoutofindia.com, an advisory platform for D2C brands and small exporters in India, with user accounts, plan requests and an admin area.

## Key Features

1. Sign up, sign in and password reset with server side sessions
2. Service plans whose prices appear only to signed in users
3. Enquiry and plan request tracking with an admin overview
4. Export guide, market briefings and FTA tracker
5. Sitemap, robots and llms.txt for search and AI discovery

## Tech Stack

`JavaScript` `Cloudflare Pages` `Functions` `D1 SQL` `Python` `HTML/CSS`

## Skills Learnt

| Area | What this project covers |
| :-- | :-- |
| Serverless | API routes on Cloudflare Pages Functions |
| Database | Relational schema design on D1 (SQLite) |
| Security | Hashed session tokens and rate limiting |
| SEO and AEO | Structured pages, sitemap and llms.txt |
| Tooling | Python script that generates the static pages |

## Getting Started

```bash
git clone https://github.com/Kevin-Parekh/Export-out-of-india.git
cd Export-out-of-india
npx wrangler d1 execute eoi-db --local --file=./schema.sql
npx wrangler pages dev public
```

A Cloudflare D1 database named `eoi-db` must be configured first. `schema.sql` drops and recreates its tables, so never run it against a live database that holds data.

## Author

**Kevin Parekh**, I.T engineer and AI trainer, Bhavnagar, Gujarat, India

[GitHub](https://github.com/Kevin-Parekh) | [LinkedIn](https://www.linkedin.com/in/kevin-parekh-a425013b2/) | [TICL Academy](https://academy.ticl.in)
