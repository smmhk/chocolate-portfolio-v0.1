import { createRoot } from 'react-dom/client'
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, ChartNoAxesColumn,
  CircleCheck, Database, FileText, FolderGit2, LayoutGrid, Play, ShoppingBag,
  Workflow, type LucideIcon,
} from 'lucide-react'
import { OrderJourney } from './OrderJourney'
import executiveScreenshot from './assets/dashboard-exec.jpg'
import channelScreenshot from './assets/dashboard-channel.jpg'
import onlineSalesScreenshot from './assets/data_studio_online_sales.png'
import onlineProductScreenshot from './assets/data_studio_online_product.png'
import './styles.css'

type ResourceDetails = {
  title: string
  description: string
  linkLabel: string
  url?: string
}

type WorkflowStep = {
  title: string
  description: string
  icon: LucideIcon
  url: string
  linkLabel?: string
}

type ConfirmedPlan = {
  title: string
  description: string
}

const githubRepositoryUrl = 'https://github.com/smmhk/chocolate-commerce-data-platform'
const ingestionCodeUrl = `${githubRepositoryUrl}/blob/main/orchestration/kestra/flows/chocolate/workflows/chocolate.online_raw_ingestion.yaml`

const reportUrl = 'https://datastudio.google.com/u/0/reporting/21ef132e-65f7-4ea7-a45a-7dfe39c5d727/page'
const executiveUrl = reportUrl + '/p_9a4uc9pt9d'
const channelUrl = reportUrl + '/p_u60jkfqt9d'

const liveDashboard = {
  title: 'Explore the Live Dashboard',
  description: 'Compare online and in-store sales, then explore store, product, customer, and cohort performance across seven report pages.',
  linkLabel: 'Explore the Live Dashboard',
  url: executiveUrl,
} satisfies ResourceDetails

const workflowSteps: WorkflowStep[] = [
  { title: 'Data Ingestion', description: 'Ingest online store CSV exports and retail orders from the Square Sandbox API.', icon: ShoppingBag, url: ingestionCodeUrl },
  {
    title: 'Storage',
    description: 'Land both feeds in PostgreSQL, snapshot them to Cloud Storage, and load separate raw datasets into BigQuery.',
    icon: Database,
    url: `${githubRepositoryUrl}/blob/main/orchestration/kestra/flows/chocolate/to_bigquery/online/chocolate.online_orders_to_file.yaml`,
  },
  {
    title: 'dbt Transformations',
    description: 'Align order status and reporting dates across channels. Keep one fact per completed order and a separate fact per item line.',
    icon: Workflow,
    url: `${githubRepositoryUrl}/blob/main/chocolate_dbt/models/intermediate/int_unified_orders.sql`,
  },
  {
    title: 'Analytics Marts',
    description: 'Aggregate completed orders by Vancouver business date and channel. Build separate views for stores, products, and customers.',
    icon: LayoutGrid,
    url: `${githubRepositoryUrl}/blob/main/chocolate_dbt/models/marts/mart_daily_sales.sql`,
  },
  {
    title: 'Data Studio',
    description: 'Publish a seven-page report with channel and store comparisons, product trends, and customer insights.',
    icon: ChartNoAxesColumn,
    url: liveDashboard.url,
    linkLabel: liveDashboard.linkLabel,
  },
]

const demoVideo: ResourceDetails = { title: 'Watch the Workflow Run', description: 'See how an online order makes its way to the dashboard.', linkLabel: 'Watch the Workflow Run'}
const presentation: ResourceDetails = {
  title: 'View the Slide Deck',
  description: 'Slides covering the project background and workflow.',
  linkLabel: 'View the Slide Deck',
  url: 'https://docs.google.com/presentation/d/10MhdGfXEm0RGOn59qJTu5c5enGqzYqhf/edit?usp=sharing&ouid=101926343363175222297&rtpof=true&sd=true',
}
const github: ResourceDetails = { title: 'View the Code on GitHub', description: 'Find the implementation code and technical details for each step.', linkLabel: 'View the Code on GitHub', url: githubRepositoryUrl }
const confirmedPlans: ConfirmedPlan[] = [
  {
    title: 'Payments, refunds, and promotions',
    description: 'Model payment and refund events, measure promotions, and expand the discounted POS cohort.',
  },
  {
    title: 'Customer analytics and pipeline automation',
    description: 'Extend loyalty, cohort, and repeat-purchase analysis. Add scheduled runs, validation, and recovery.',
  },
]

function getPublicUrl(value?: string) {
  if (!value?.trim()) return undefined

  try {
    const url = new URL(value)
    if ((url.protocol === 'https:' || url.protocol === 'http:') && !url.username && !url.password) {
      return url.href
    }
  } catch {
    return undefined
  }
  return undefined
}

function ResourceAccess({ url, label, unavailable = 'Resource unavailable' }: {
  url?: string
  label: string
  unavailable?: string
}) {
  const publicUrl = getPublicUrl(url)

  return publicUrl ? (
    <a className="resource-link" href={publicUrl}>{label}<ArrowUpRight size={15} aria-hidden="true" /></a>
  ) : (
    <span className="resource-status">{unavailable}</span>
  )
}

function ResourceCard({ resource, icon: Icon, unavailable }: {
  resource: ResourceDetails
  icon: LucideIcon
  unavailable?: string
}) {
  return (
    <article className="resource-card">
      <span className="tile"><Icon size={21} aria-hidden="true" /></span>
      <div>
        <h3>{resource.title}</h3>
        <p>{resource.description}</p>
        <ResourceAccess url={resource.url} label={resource.linkLabel} unavailable={unavailable} />
      </div>
    </article>
  )
}

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
}

function HeroIllustration() {
  return (
    <figure className="hero-figure">
      <div className="figure-heading"><span className="figure-dot" />Online &amp; POS Analytics</div>
      <div className="figure-path" aria-hidden="true">
        <div className="figure-node"><ShoppingBag /><span>Online + POS</span></div>
        <span className="connector"><ArrowRight /></span>
        <div className="figure-node figure-node-center"><Database /><span>Data</span></div>
        <span className="connector"><ArrowRight /></span>
        <div className="figure-node"><ChartNoAxesColumn /><span>Dashboard</span></div>
      </div>
      <figcaption><span>Two order sources, one reporting workflow</span><ArrowDownRight size={19} aria-hidden="true" /></figcaption>
    </figure>
  )
}

function WorkflowSection() {
  return (
    <section id="workflow" className="section workflow-section" aria-labelledby="workflow-title">
      <div className="section-heading">
        <h2 id="workflow-title">Online &amp; POS Analytics Workflow</h2>
        <span className="completed"><CircleCheck size={16} aria-hidden="true" />Implemented in V1</span>
      </div>
      <ol className="workflow-grid">
        {workflowSteps.map(({ title, description, icon: Icon, url, linkLabel }, index) => (
          <li className="step-card" key={title}>
            <div className="step-top">
              <span className="tile"><Icon size={22} aria-hidden="true" /></span>
              <span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            <ResourceAccess url={url} label={linkLabel ?? `View ${title} code on GitHub`} />
          </li>
        ))}
      </ol>
      <ResourceCard resource={demoVideo} icon={Play} unavailable="Video unavailable" />
    </section>
  )
}

function ProjectStory() {
  return (
    <section className="section" aria-labelledby="story-title">
      <div className="section-heading"><h2 id="story-title">Why I Built This Project</h2></div>
      <div className="project-story">
        <p>When I moved to Canada, I was curious about how often I saw specialty chocolate shops and how people gave chocolate as gifts for special occasions. A Purdys shop near my home got me looking into how chocolate retailers sell across stores and online.</p>
        <p>That raised a data question: <strong>How could a retailer bring online and in-store orders together to understand what sells across channels?</strong> I created <em>Charlie’s Chocolate Factory</em>, a fictional retailer, to explore that question with simulated commerce data.</p>
        <p>I started with online orders, then added in-store purchases from a POS simulator and Square Sandbox. I preserved the original Vancouver business date for retail purchases so both channels could be compared on the same timeline.</p>
      </div>
    </section>
  )
}

function App() {
  return (
    <>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#top"><BrandMark /><span>Chocolate Commerce</span></a>
          <nav aria-label="Main navigation">
            <a href="#workflow">Workflow</a>
            <a href="#dashboard">Dashboard</a>
            <a href="#resources">Project Resources</a>
          </nav>
        </div>
      </header>
      <main id="top" className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <div>
            <p className="project-name">Chocolate Commerce · A Data Engineering Portfolio Project</p>
            <h1 id="hero-title">From Online &amp; In-Store Orders <span>to One Dashboard</span></h1>
            <p className="developer-intro">
              Backend Developer transitioning into Data Engineering
              <span aria-hidden="true"> | </span>
              Building end-to-end data platforms with Python, SQL, GCP &amp; AI-assisted workflows
            </p>
            <p className="hero-description">
  I built an end-to-end pipeline that brings synthetic online and in-store orders into BigQuery,
  models them with dbt, and compares both sales channels in Data Studio.
</p>

<div className="flex flex-wrap items-center gap-x-3">
  <a className="primary-link" href="#workflow">
    Explore the Workflow <ArrowDown size={17} aria-hidden="true" />
  </a>
  <a
    className="primary-link"
    href={liveDashboard.url}
    target="_blank"
    rel="noopener noreferrer"
  >
    Open the Live Dashboard <ArrowUpRight size={17} aria-hidden="true" />
  </a>
</div>
          </div>
          <HeroIllustration />
        </section>

        <ProjectStory />
        <OrderJourney ingestionCodeUrl={ingestionCodeUrl} getPublicUrl={getPublicUrl} />
        <WorkflowSection />

        <section id="dashboard" className="section" aria-labelledby="dashboard-title">
          <div className="section-heading"><h2 id="dashboard-title">Dashboard Walkthrough</h2></div>
          <p className="dashboard-scope">
            December 1, 2026 report snapshot · Completed synthetic purchases · January 2025–October 2026
          </p>
          <dl className="analytics-summary">
            <div><dt>Completed orders</dt><dd>919</dd><p>580 online · 339 in-store</p></div>
            <div><dt>Product revenue</dt><dd>CA$56,541.66</dd><p>After product discounts, before tax and shipping</p></div>
            <div><dt>In-store product revenue</dt><dd>CA$12,947.68</dd><p>22.9% of product revenue across three stores</p></div>
          </dl>
          <div className="dashboard-screenshots integrated-screenshots">
            <figure>
              <a href={executiveUrl}>
                <img src={executiveScreenshot} alt="Executive Overview with 919 completed orders, CA$56,541.66 product revenue, and the channel split" loading="lazy" width={720} height={449} />
              </a>
              <figcaption>Executive Overview <ArrowUpRight size={15} aria-hidden="true" /></figcaption>
            </figure>
            <figure>
              <a href={channelUrl}>
                <img src={channelScreenshot} alt="Channel & Store Performance, showing the daily revenue trend and location-level order counts" loading="lazy" width={720} height={449} />
              </a>
              <figcaption>Channel &amp; Store Performance <ArrowUpRight size={15} aria-hidden="true" /></figcaption>
            </figure>
          </div>
          <div className="dashboard-context">
            <p><strong>POS coverage.</strong> Lovable stored 400 completed POS purchases. The V1 Square reporting path excluded 61 discounted purchases, leaving 339 completed orders across Downtown Vancouver, Burnaby, and Richmond.</p>
            <ResourceCard resource={liveDashboard} icon={ArrowUpRight} />
          </div>
          <details className="online-examples" id="online-product-performance">
            <summary>See the original online dashboard views</summary>
            <div className="dashboard-screenshots integrated-screenshots">
              <figure>
                <img src={onlineSalesScreenshot} alt="Online order counts and amounts with monthly trends" loading="lazy" width={991} height={745} />
                <figcaption>Online Sales Overview</figcaption>
              </figure>
              <figure>
                <img src={onlineProductScreenshot} alt="Top five online products and category totals by units sold" loading="lazy" width={990} height={741} />
                <figcaption>Online Product Performance</figcaption>
              </figure>
            </div>
          </details>
        </section>

        <section className="section" aria-labelledby="plans-title">
          <div className="section-heading"><h2 id="plans-title">What’s Next</h2></div>
          {confirmedPlans.length > 0 ? (
            <ul className="plan-list">
              {confirmedPlans.map((plan) => (
                <li key={plan.title}><span className="resource-status">Planned</span><h3>{plan.title}</h3><p>{plan.description}</p></li>
              ))}
            </ul>
          ) : <p className="plan-empty">Future milestones will appear here once confirmed.</p>}
        </section>

        <section id="resources" className="section resources-section" aria-labelledby="resources-title">
          <div className="section-heading"><h2 id="resources-title">Project Resources</h2></div>
          <div className="resources-grid">
            <ResourceCard resource={presentation} icon={FileText} unavailable="Slide deck coming soon" />
            <ResourceCard resource={github} icon={FolderGit2} unavailable="Repository link unavailable" />
          </div>
        </section>
      </main>
      <footer><div className="shell footer-inner"><span>Chocolate Commerce Data Engineering</span><span>V1 · Online &amp; POS</span></div></footer>
    </>
  )
}

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('The portfolio root element is missing.')

createRoot(rootElement).render(<App />)