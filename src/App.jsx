import { useEffect, useState } from 'react'
import './App.css'

import character from './assets/figma/415d54b37e1afd42.webp'
import growth from './assets/figma/cd96bd6d1e011bd7.webp'
import facebook from './assets/figma/0b047010dc2cf6c3.webp'
import instagram from './assets/figma/01dbc462f44f0dbe.webp'
import linkedin from './assets/figma/18a62d263198b95c.webp'
import telegram from './assets/figma/5533f7f3f89b9804.webp'
import tiktok from './assets/figma/34ada6fd93b5e601.webp'
import spotify from './assets/figma/448ad1408e15aa95.webp'
import logo from './assets/figma/footer-logo.svg'
import counterUser from './assets/figma/counter-user.svg'
import counterPackage from './assets/figma/counter-package.svg'
import counterUsers from './assets/figma/counter-users.svg'
import counterOrders from './assets/figma/counter-orders.svg'
import counterTicket from './assets/figma/counter-ticket.svg'
import serviceFacebook from './assets/figma/sm-service-facebook.webp'
import serviceInstagram from './assets/figma/sm-service-instagram.webp'
import serviceYoutube from './assets/figma/sm-service-youtube.webp'
import serviceLinkedin from './assets/figma/sm-service-linkedin.webp'
import serviceX from './assets/figma/sm-service-x.webp'
import serviceTiktok from './assets/figma/sm-service-tiktok.webp'
import serviceTelegram from './assets/figma/sm-service-telegram.webp'
import serviceSpotify from './assets/figma/sm-service-spotify.webp'
import serviceSoundcloud from './assets/figma/sm-service-soundcloud.webp'
import serviceThreads from './assets/figma/sm-service-threads.webp'
import serviceDiscord from './assets/figma/sm-service-discord.webp'
import serviceFlickr from './assets/figma/sm-service-flickr.webp'
import serviceGlobe from './assets/figma/sm-service-globe.webp'
import serviceReddit from './assets/figma/sm-service-reddit.webp'
import serviceShopee from './assets/figma/sm-service-shopee.webp'
import serviceCharacter from './assets/figma/service-character.webp'
import serviceHeart from './assets/figma/service-heart.webp'
import serviceRocket from './assets/figma/service-rocket.webp'
import serviceTarget from './assets/figma/service-target.webp'
import howStepOne from './assets/figma/how-step-icon-1.svg'
import howStepTwo from './assets/figma/how-step-icon-2.svg'
import howStepThree from './assets/figma/how-step-icon-3.svg'
import howStepFour from './assets/figma/how-step-icon-4.svg'
import paymentOrbit from './assets/figma/payment-orbit.svg'
import paymentVisa from './assets/figma/payment-visa.svg'
import paymentMastercard from './assets/figma/payment-mastercard.svg'
import paymentAmex from './assets/figma/payment-amex.svg'
import paymentUnionpay from './assets/figma/payment-unionpay.svg'
import paymentBkash from './assets/figma/payment-bkash.svg'
import paymentNagad from './assets/figma/payment-nagad.svg'
import paymentNexus from './assets/figma/payment-nexus.webp'
import paymentUpay from './assets/figma/payment-upay.webp'
import paymentRocket from './assets/figma/payment-rocket.webp'
import paystation from './assets/figma/paystation.svg'
import paymentPartnerOne from './assets/figma/payment-partner-1.webp'
import paymentPartnerTwo from './assets/figma/payment-partner-2.webp'
import paymentPartnerThree from './assets/figma/payment-partner-3.webp'
import paymentPartnerFour from './assets/figma/payment-partner-4.webp'
import paymentPartnerFive from './assets/figma/payment-partner-5.webp'
import paymentPartnerCitytouch from './assets/figma/payment-partner-citytouch.webp'
import paymentPartnerSix from './assets/figma/payment-partner-6.webp'
import paymentPartnerSeven from './assets/figma/payment-partner-7.webp'
import paymentPartnerEight from './assets/figma/payment-partner-8.webp'
import paymentPartnerVerified from './assets/figma/payment-partner-verified.webp'
import featureApi from './assets/figma/feature-api.webp'
import featureMassOrder from './assets/figma/feature-mass-order.webp'
import featureDripFeed from './assets/figma/feature-drip-feed.webp'
import providerArt from './assets/figma/provider-art.svg'
import providerBackground from './assets/figma/provider-bg.svg'
import keyQuality from './assets/figma/key-power-quality.svg'
import keyServices from './assets/figma/key-power-services.svg'
import keyDashboard from './assets/figma/key-power-dashboard.svg'
import keyPrice from './assets/figma/key-power-price.webp'
import keyPayment from './assets/figma/key-power-payment.webp'
import keySpeed from './assets/figma/key-power-speed.webp'
import keySupport from './assets/figma/key-power-support.webp'
import keyRefund from './assets/figma/key-power-refund.webp'
import keyCountry from './assets/figma/key-power-country.webp'
import audienceBackground from './assets/figma/social-audience-bg.svg'
import affiliateArt from './assets/figma/affiliate-panel.webp'
import affiliateNetwork from './assets/figma/affiliate-network.webp'
import whyGoogle from './assets/figma/why-google.svg'
import whyTrustpilot from './assets/figma/why-trustpilot.svg'
import whyFacebook from './assets/figma/why-facebook.svg'
import whyStars from './assets/figma/why-stars.svg'
import countryUsa from './assets/figma/country-usa.webp'
import countryIndia from './assets/figma/country-india.webp'
import countryBangladesh from './assets/figma/country-bangladesh.webp'
import countryUk from './assets/figma/country-uk.webp'
import faqBackground from './assets/figma/faq-bg.webp'
import testimonialAvatarOne from './assets/figma/testimonial-avatar-1.webp'
import testimonialAvatarTwo from './assets/figma/testimonial-avatar-2.webp'
import testimonialAvatarThree from './assets/figma/testimonial-avatar-3.webp'
import blogPhotoOne from './assets/figma/blog-photo-1.webp'
import blogPhotoTwo from './assets/figma/blog-photo-2.webp'
import blogPhotoThree from './assets/figma/blog-photo-3.webp'
import sparkleLarge from './assets/figma/tag-sparkle-large.svg'
import sparkleMedium from './assets/figma/tag-sparkle-medium.svg'
import sparkleSmall from './assets/figma/tag-sparkle-small.svg'

const navItems = [
  ['Home', 'home'],
  ['Service', 'services'],
  ['API', 'features'],
  ['About Us', 'about'],
  ['Contact Us', 'footer'],
  ['Blog', 'blogs'],
]

const faqItems = [
  ['What is an SMM panel?', 'An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.'],
  ['Is my account safe? Do you need my password?', 'Your account stays in your control. We never ask for your social media password to place an order.'],
  ['How fast does delivery start?', 'Most orders begin shortly after payment and order details are confirmed. The start time depends on the selected service.'],
  ['Do you offer refills?', 'Refills are available for eligible services when a drop occurs within the service refill period.'],
  ['Can I get a refund?', 'If an order cannot be completed, the undelivered balance is returned to your account according to the service terms.'],
  ['What is drip feed delivery?', 'Drip feed splits an order into smaller deliveries over a chosen period instead of sending the full quantity at once.'],
  ['What is the minimum order?', 'The minimum quantity is shown on each service before you place an order.'],
]

const serviceTabs = [
  ['Facebook', serviceFacebook],
  ['Instagram', serviceInstagram],
  ['YouTube', serviceYoutube],
  ['LinkedIn', serviceLinkedin],
  ['X (Twitter)', serviceX],
  ['TikTok', serviceTiktok],
  ['Telegram', serviceTelegram],
  ['Spotify', serviceSpotify],
  ['Sound Cloud', serviceSoundcloud],
  ['Threads', serviceThreads],
  ['Discord', serviceDiscord],
  ['Traffic', [serviceFlickr, serviceGlobe]],
  ['Shopee', [serviceReddit, serviceShopee]],
]
const serviceContent = {
  Facebook: ['Best SMM Panel for Facebook', "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts."],
  Instagram: ['Instagram SMM Panel', 'Build your Instagram presence with follower, likes, views, and engagement services for every kind of account.'],
  YouTube: ['YouTube SMM Panel', 'Increase subscribers, views, watch time, and live-stream engagement with services made for creators.'],
  LinkedIn: ['LinkedIn SMM Panel', 'Strengthen your professional presence with targeted LinkedIn followers, reactions, and post engagement.'],
  'X (Twitter)': ['X (Twitter) SMM Panel', 'Reach more people with X followers, post engagement, and visibility services.'],
  TikTok: ['TikTok SMM Panel', 'Give your short-form videos momentum with TikTok views, followers, and engagement.'],
  Telegram: ['Telegram SMM Panel', 'Grow your Telegram channel and community with audience and engagement services.'],
  Spotify: ['Spotify SMM Panel', 'Promote your music with Spotify plays, followers, and playlist-focused services.'],
  'Sound Cloud': ['SoundCloud SMM Panel', 'Reach new listeners with SoundCloud plays, followers, and track engagement.'],
  Threads: ['Threads SMM Panel', 'Build a stronger Threads presence with follower and post-engagement services.'],
  Discord: ['Discord SMM Panel', 'Bring more people to your community with Discord server growth services.'],
  Traffic: ['Website Traffic Services', 'Reach more visitors with website traffic services from a range of locations and sources.'],
  Shopee: ['Shopee SMM Panel', 'Grow your Shopee store with services designed to increase visibility and engagement.'],
}

function SectionTag({ children }) {
  return (
    <div className="section-label">
      <div className="section-sparkles" aria-hidden="true">
        <img src={sparkleSmall} alt="" />
        <img src={sparkleMedium} alt="" />
        <img src={sparkleLarge} alt="" />
        <img src={sparkleMedium} alt="" />
        <img src={sparkleSmall} alt="" />
      </div>
      <div className="section-tag">{children}</div>
    </div>
  )
}

function SectionHeading({ tag, title, text, centered = true }) {
  return (
    <header className={`section-heading ${centered ? 'centered' : ''}`}>
      <SectionTag>{tag}</SectionTag>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </header>
  )
}

function PrimaryButton({ children, href = '#services', className = '' }) {
  return <a className={`primary-button ${className}`} href={href}>{children}<span aria-hidden="true">→</span></a>
}

function Header({ isLight, setIsLight }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="header">
      <div className="header-inner">
        <a className="brand" href="#home" aria-label="Inforisen home">Inforisen</a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="signup" href="#signup"><span>♙</span> Sign Up</a>
          <button className={`theme-toggle ${isLight ? 'light' : ''}`} type="button" aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'} onClick={() => setIsLight(!isLight)}>
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid" aria-hidden="true" />
      <div className="container hero-container">
        <div className="hero-copy reveal">
          <div className="hero-kicker">World&apos;s #1 SMM PANEL</div>
          <h1>World&apos;s Best and <span>Cheapest SMM Panel</span> Services Provider</h1>
          <p>4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K. Orders begin in 1 minute.</p>
          <p className="offer">Special Offer: Deposit $100 and get a 5% Bonus instantly.</p>
          <div className="hero-actions" id="signup">
            <a className="primary-button sign-in" href="#signup">♙ Sign In</a>
            <a className="secondary-button" href="#signup">Create An Account</a>
          </div>
        </div>
        <div className="hero-art reveal">
          <div className="hero-orbit" />
          <img className="hero-character" src={character} alt="Inforisen growth specialist holding a laptop" loading="eager" />
          <img className="hero-growth" src={growth} alt="Orange growth chart" loading="eager" />
          <div className="hero-board">
            <span>Facebook</span><span>Instagram</span><span>Strategy</span>
          </div>
          <div className="hero-brand">Inforisen</div>
          <div className="social-bar" aria-label="Social platforms">
            {[facebook, instagram, linkedin, telegram, tiktok, spotify].map((src, index) => (
              <img key={index} src={src} alt="" loading="eager" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function GrowthPlatform() {
  const stats = [
    [counterUser, '13,485', 'Active Users'],
    [counterPackage, '4,298', 'Services'],
    [counterUsers, '13,590', 'Users'],
    [counterOrders, '13,90,199', 'Orders'],
    [counterOrders, '11,09,869', 'Completed Orders'],
    [counterTicket, '10,561', 'Tickets'],
  ]
  return (
    <section className="growth-section" id="about">
      <div className="container split-intro">
        <div>
          <SectionTag>Global Leader in SMM</SectionTag>
          <h2>#1 Global Growth Platform™</h2>
          <p className="display-subtitle">Join us today, and let&apos;s take your social media expertise to the next level!</p>
        </div>
        <div className="intro-copy">
          <p>We started as a wholesale SMM panel built for resellers. We grew into a platform trusted by creators, agencies, and brands across 20+ countries, with one dashboard, fast delivery, and pricing that leaves room for profit.</p>
          <PrimaryButton href="#services">Learn More</PrimaryButton>
        </div>
      </div>
      <div className="stats-area">
        <div className="container stats-grid">
          {stats.map(([icon, value, label]) => (
            <article className="stat-card" key={label}>
              <img className="stat-icon" src={icon} alt="" />
              <strong>{value}</strong>
              <span>{label}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  const [active, setActive] = useState('Facebook')
  const [title, description] = serviceContent[active]
  const renderTab = ([tab, icon]) => (
    <button key={tab} type="button" role="tab" aria-selected={active === tab} className={active === tab ? 'active' : ''} onClick={() => setActive(tab)}>
      {Array.isArray(icon)
        ? <span className="service-tab-icon service-tab-icon-pair"><img src={icon[0]} alt="" /><img src={icon[1]} alt="" /></span>
        : <img className="service-tab-icon" src={icon} alt="" />}
      <span>{tab}</span>
    </button>
  )
  return (
    <section className="services-section" id="services">
      <div className="container">
        <SectionHeading tag="SMM Panel Services" title="Our Affordable SMM Panel Services for Your Brand Success" text="Our social media marketing panel services cover every major platform at prices starting at $0.01. Resellers, creators, and businesses use our panel to grow their follower base, increase engagement, and drive conversions without overspending on social media marketing." />
        <div className="service-tabs" role="tablist" aria-label="SMM services">
          <div className="service-tabs-row">{serviceTabs.slice(0, 6).map(renderTab)}</div>
          <div className="service-tabs-row">{serviceTabs.slice(6).map(renderTab)}</div>
        </div>
        <div className="service-panel" role="tabpanel">
          <div className="service-art">
            <img className="service-character" src={serviceCharacter} alt="" loading="lazy" />
            <img className="service-heart" src={serviceHeart} alt="" loading="lazy" />
            <img className="service-target" src={serviceTarget} alt="" loading="lazy" />
            <img className="service-facebook" src={serviceFacebook} alt="" loading="lazy" />
            <img className="service-rocket" src={serviceRocket} alt="" loading="lazy" />
          </div>
          <div className="service-copy">
            <h3>{title}</h3>
            <p>{description}</p>
            <PrimaryButton href="#signup">Our {active} Service</PrimaryButton>
          </div>
        </div>
        <div className="section-cta"><PrimaryButton href="#how-to-use">View More Services</PrimaryButton></div>
      </div>
    </section>
  )
}

function HowToUse() {
  const steps = [
    ['Sign Up', 'Sign up with your email in under 2 minutes. No verification delays, no setup fees.', howStepOne, 'Sign Up Now', '#signup'],
    ['Add Funds', 'Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.', howStepTwo, 'Check Payment Methods', '#payments'],
    ['Browse Our Services', '4,562+ services across 12 platforms — find the right service for your campaign.', howStepThree, 'Check Our Service', '#services'],
    ['Place Your Order', 'Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.', howStepFour, 'Sign Up Now', '#signup'],
    ['Get Result', 'Small orders start within 1 minute. Track live delivery status directly from your dashboard.', null, 'Sign Up Now', '#signup'],
  ]
  return (
    <section className="how-section" id="how-to-use">
      <div className="container">
        <SectionHeading tag="How does SMM Panel Work?" title="Want to start placing orders on our panel? Follow these easy steps." />
        <div className="steps-grid">
          {steps.map(([title, text, icon, action, href], index) => (
            <article className="step-card" key={title}>
              <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
              {icon && <img className="step-icon" src={icon} alt="" />}
              <h3>{title}</h3>
              <p>{text}</p>
              <a className="step-link" href={href}>{action}<span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
        <div className="how-cta"><PrimaryButton href="#signup">Sign Up Now</PrimaryButton></div>
      </div>
    </section>
  )
}

function Payments() {
  const methods = [
    ['Visa', paymentVisa],
    ['bKash', paymentBkash],
    ['Nagad', paymentNagad],
    ['UPay', paymentUpay],
    ['UnionPay', paymentUnionpay],
    ['Mastercard', paymentMastercard],
    ['American Express', paymentAmex],
    ['NexusPay', paymentNexus],
  ]
  return (
    <section className="payment-section" id="payments">
      <div className="container">
        <SectionHeading tag="Payment Methods" title="10+ Payment Methods Available for International and Local Users" text="Pay quickly and securely using trusted local and international payment providers." />
        <div className="payment-orbit" aria-label="Available payment methods">
          <img className="orbit-art" src={paymentOrbit} alt="" />
          {methods.map(([method, image], index) => (
            <div className={`payment-node node-${index + 1}`} key={method}>
              <img src={image} alt={method} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Features({ id = 'features' }) {
  const features = [
    [featureApi, 'API Integration', 'Automate orders and connect your workflow with a powerful API built for resellers and platforms.'],
    [featureMassOrder, 'Mass Order', 'Place multiple orders at once and manage campaigns through one efficient workflow.'],
    [featureDripFeed, 'Drip Feed System', 'Schedule gradual delivery to spread engagement over time and keep your campaigns paced.'],
  ]
  const [active, setActive] = useState(0)
  return (
    <section className="features-section" id={id}>
      <div className="container">
        <SectionHeading tag="Key Features" title="Key Features of Our SMM Panel" text="Discover the tools and features that make Inforisen a reliable SMM panel for your business." />
        <div className="feature-grid">
          {features.map(([image, title, text], index) => (
            <article className={`feature-card ${active === index ? 'active' : ''}`} key={title} onMouseEnter={() => setActive(index)}>
              <img className="feature-icon" src={image} alt="" loading="lazy" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="feature-controls" aria-label="Feature slider">
          <button type="button" aria-label="Previous feature" onClick={() => setActive((active + features.length - 1) % features.length)}>‹</button>
          {features.map((_, index) => <button key={index} type="button" aria-label={`Feature ${index + 1}`} className={active === index ? 'active' : ''} onClick={() => setActive(index)} />)}
          <button type="button" aria-label="Next feature" onClick={() => setActive((active + 1) % features.length)}>›</button>
        </div>
      </div>
    </section>
  )
}

function ProviderStory() {
  return (
    <section className="provider-section" id="provider" style={{ backgroundImage: `url(${providerBackground})` }}>
      <div className="container provider-grid">
        <div className="provider-copy">
          <SectionTag>SMM Panel Services Provider</SectionTag>
          <h2>The Story Behind Inforisen</h2>
          <p>Inforisen began with a simple idea: make social growth accessible to agencies, creators, and ambitious brands.</p>
          <p>We built a reliable wholesale platform that combines fast delivery, transparent pricing, and a support-first approach.</p>
          <PrimaryButton href="#about">Read Our Story</PrimaryButton>
        </div>
        <img className="provider-art" src={providerArt} alt="Inforisen social media growth illustration" loading="lazy" />
      </div>
    </section>
  )
}

function KeyPower() {
  const cards = [
    [keyQuality, 'High-Quality Engagements', 'Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.'],
    [keyServices, 'Wide Range of Services', 'From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and website traffic, our SMM panel covers every major platform in one place.'],
    [keyDashboard, 'User-Friendly Dashboard', 'Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance.'],
    [keyPrice, 'Cost-Effective SMM Services (From $0.01)', 'You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.'],
    [keyPayment, '10+ methods Payment Systems', 'Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.'],
    [keySpeed, 'Orders start in 1 minute', 'Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.'],
    [keySupport, 'Avg response under 5 minutes (24/7 Support)', 'Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly with a maximum wait time of 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.'],
    [keyRefund, 'Refund Opportunity', 'Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.'],
    [keyCountry, 'Country-Specific Services', 'Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.'],
  ]
  return (
    <section className="key-power-section">
      <div className="container">
        <SectionHeading tag="The key Power" title="Advantages of Using Our Top SMM Panels Services" text="Every order you place on our premium SMM panel comes backed by quality delivery, competitive pricing, and support that keeps your campaigns running without interruption." />
        <div className="key-power-grid">
          {cards.map(([image, title, text], index) => (
            <article key={title} className={`key-power-card key-power-card-${index + 1}`}>
              <div className="key-power-icon"><img src={image} alt="" loading="lazy" /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="section-cta"><PrimaryButton href="#signup">Buy Now</PrimaryButton></div>
      </div>
    </section>
  )
}

function SocialMediaMarketing() {
  const audiences = [
    ['Digital Marketing Agencies', 'Manage client campaigns and scale social media delivery from one reliable panel.'],
    ['E-commerce & Local Businesses', 'Build visibility for products, services, and local brands across key platforms.'],
    ['Influencers & Content Creators', 'Reach new audiences and support the content you create with flexible services.'],
    ['Musicians & Artists', 'Promote releases and grow engagement across music and social platforms.'],
    ['Startups & New Brands', 'Establish a social presence and build momentum as your brand grows.'],
    ['Non-Profits & Event Organisers', 'Raise awareness and reach more people around causes, events, and campaigns.'],
  ]
  const [open, setOpen] = useState(0)
  return (
    <section className="audience-section" style={{ backgroundImage: `url(${audienceBackground})` }}>
      <div className="container audience-grid">
        <div className="audience-copy">
          <SectionTag>Who Can Benefit</SectionTag>
          <h2>Who Can Benefit from Our SMM Services?</h2>
          <p>Inforisen supports people and teams at every stage of their social media growth.</p>
          <PrimaryButton href="#signup">Get Started</PrimaryButton>
        </div>
        <div className="audience-list">
          {audiences.map(([title, text], index) => (
            <article className={`audience-item ${open === index ? 'open' : ''}`} key={title}>
              <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>
                <span>{title}</span><b aria-hidden="true">{open === index ? '−' : '+'}</b>
              </button>
              {open === index && <p>{text}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function AffiliatePanel() {
  return (
    <section className="affiliate-section">
      <div className="container affiliate-grid">
        <div className="affiliate-copy">
          <SectionTag>Affiliate &amp; Child Panel</SectionTag>
          <h2>Want to Earn Money with Affiliate &amp; Child Panel in Bangladesh?</h2>
          <p>Start your own SMM business with Inforisen. Sign up, refer customers, or launch a child panel and grow with dependable services and dedicated support.</p>
          <PrimaryButton href="#signup">Sign Up Now</PrimaryButton>
        </div>
        <div className="affiliate-art">
          <img className="affiliate-main-art" src={affiliateArt} alt="Affiliate panel illustration" loading="lazy" />
          <img className="affiliate-network-art" src={affiliateNetwork} alt="" loading="lazy" />
        </div>
      </div>
    </section>
  )
}

function WhyUsersChooseUs() {
  const reviews = [
    [whyGoogle, 'Google', '4.9', 'Excellent'],
    [whyTrustpilot, 'Trustpilot', '4.8', 'Great'],
    [whyFacebook, 'Facebook', '4.9', 'Recommended'],
  ]
  return (
    <section className="why-section">
      <div className="container">
        <SectionHeading tag="Why Choose Us" title="Why Users Choose Us?" />
        <div className="review-grid">
          {reviews.map(([image, name, rating, caption]) => (
            <article className="review-card" key={name}>
              <img src={image} alt={`${name} reviews`} loading="lazy" />
              <strong>{rating}<span> / 5</span></strong>
              <img className="review-stars" src={whyStars} alt="5 out of 5 stars" loading="lazy" />
              <p>{caption}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const testimonials = [
    ['Emily', 'Social Media Influencer', testimonialAvatarOne],
    ['Zin Min Khant', 'Business Owner', testimonialAvatarTwo],
    ['Emily', 'Social Media Influencer', testimonialAvatarThree],
    ['Zin Min Khant', 'Business Owner', testimonialAvatarTwo],
  ]
  const quote = "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!"
  const [active, setActive] = useState(1)
  const move = delta => setActive((active + delta + testimonials.length) % testimonials.length)
  return (
    <section className="testimonial-section" id="testimonials">
      <div className="container">
        <SectionHeading tag="Testimonial" title="Client feedback on our Cheap SMM Panel Services" text="Nothing speaks louder than the voices of satisfied customers. At inforisen, we pride ourselves on the positive impacts we've made on our clients." />
        <div className="testimonial-track" style={{ '--testimonial-shift': `${(active - 1) * 540}px` }}>
          {testimonials.map(([name, role, image], index) => (
            <article className={`testimonial-card ${index === active ? 'active' : ''}`} key={`${name}-${index}`}>
              <div className="quote-box">
                <div className="testimonial-stars" aria-label="5 out of 5 stars">★★★★★</div>
                <p>{quote}</p>
              </div>
              <div className="testimonial-author">
                <img className="avatar" src={image} alt="" loading="lazy" />
                <div><strong>{name}</strong><span>{role}</span></div>
              </div>
            </article>
          ))}
        </div>
        <div className="testimonial-controls">
          <button type="button" aria-label="Previous testimonial" onClick={() => move(-1)}>‹</button>
          <div className="progress" role="progressbar" aria-valuenow={active + 1} aria-valuemin="1" aria-valuemax={testimonials.length}><span style={{ width: `${((active + 1) / testimonials.length) * 100}%` }} /></div>
          <button type="button" aria-label="Next testimonial" onClick={() => move(1)}>›</button>
        </div>
      </div>
    </section>
  )
}

function Countries() {
  const countries = [
    ['Best SMM Panel in the USA', 'YouTube dominates social media growth in the US market. Inforisen covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.'],
    ['Best SMM Panel in India', "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. Inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market."],
    ['Best SMM Panel in Bangladesh', 'bKash, Nagad, Rocket, and Upay are accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.'],
    ['Best SMM Panel in the UK', 'Facebook remains the dominant platform for UK businesses and brands. Inforisen provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.'],
  ]
  return (
    <section className="countries-section" id="countries">
      <div className="container countries-container">
        <SectionHeading tag="SMM Panel Provider" title="Best SMM Panel Provider By Countries" text="The best SMM panel provider by country varies based on specific needs and preferences, but several stand out in key regions." />
        <div className="country-layout">
          {countries.map(([title, text], index) => (
            <article className={`country-card country-${index + 1}`} key={title}>
              <h3>{title}</h3><p>{text}</p>
            </article>
          ))}
          <div className="country-timeline" aria-hidden="true"><span /><span /><span /><span /></div>
          <div className="country-summary">
            <p>These providers excel in their respective countries by offering tailored solutions, understanding local dynamics, and delivering results that meet the unique needs of businesses and individuals in the <strong>UK, USA, India, and Bangladesh.</strong></p>
            <div>
              <img src={countryUsa} alt="United States flag" loading="lazy" />
              <img src={countryIndia} alt="India flag" loading="lazy" />
              <img src={countryBangladesh} alt="Bangladesh flag" loading="lazy" />
              <img src={countryUk} alt="United Kingdom flag" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq-section" id="faq" style={{ backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.92), rgba(0,0,0,.78)), url(${faqBackground})` }}>
      <div className="container faq-grid">
        <div className="faq-copy">
          <SectionTag>Frequently Asked Question</SectionTag>
          <h2>Most Asked Questions On Our SMM Panel</h2>
          <p>See our replies to some of the most asked questions about SMM panels.</p>
          <PrimaryButton href="#footer">Contact Support</PrimaryButton>
        </div>
        <div className="faq-list">
          {faqItems.map(([question, answer], index) => (
            <article className={`faq-item ${open === index ? 'open' : ''}`} key={question}>
              <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>
                <span>{question}</span><b>{open === index ? '−' : '+'}</b>
              </button>
              {open === index && <p>{answer}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Blogs() {
  const posts = [
    ['Core Features', 'A Complete Guide to Choosing the Right SMM Panel', 'A practical guide to finding the right services for your social media growth.', blogPhotoOne],
    ['SMM Panel', 'How to Grow Your Social Media Presence', 'Explore strategies for building reach, engagement, and a stronger online presence.', blogPhotoTwo],
    ['Social Media', 'The Benefits of Using an SMM Panel', 'Learn how an SMM panel can help simplify and scale your social media campaigns.', blogPhotoThree],
  ]
  return (
    <section className="blogs-section" id="blogs">
      <div className="container">
        <SectionHeading tag="Our Blogs" title="Recently Posted Blog" text="Read the latest tips, insights, and updates from Inforisen." />
        <div className="blog-grid">
          {posts.map(([category, title, text, image], index) => (
            <article className="blog-card" id={`blog-${index + 1}`} key={title}>
              <div className={`blog-art blog-art-${index + 1}`}><img src={image} alt="" loading="lazy" /><span>Read More</span></div>
              <div className="blog-content"><small>{category}</small><h3>{title}</h3><p>{text}</p><a href={`#blog-${index + 1}`}>Read More <span aria-hidden="true">↗</span></a></div>
            </article>
          ))}
        </div>
        <div className="section-cta"><PrimaryButton href="#blogs">View All Blogs</PrimaryButton></div>
      </div>
    </section>
  )
}

function BrandPayments() {
  const firstRow = [
    ['Pay Station', paystation],
    ['Mastercard', paymentMastercard],
    ['American Express', paymentAmex],
    ['UnionPay', paymentUnionpay],
    ['bKash', paymentBkash],
    ['Nagad', paymentNagad],
    ['Rocket', paymentRocket],
    ['UPay', paymentUpay],
  ]
  const secondRow = [
    ['OKash', paymentPartnerOne],
    ['Tap', paymentPartnerTwo],
    ['Islamic Wallet', paymentPartnerThree],
    ['CellFin', paymentPartnerFour],
    ['MTB', paymentPartnerFive],
    ['Citytouch', paymentPartnerCitytouch],
    ['Dimoney', paymentPartnerSix],
    ['mCash', paymentPartnerSeven],
  ]
  const verifiedTop = [
    ['Pay Station', paystation],
    ['Mastercard', paymentMastercard],
    ['American Express', paymentAmex],
    ['DBBL Nexus', paymentPartnerEight],
    ['UnionPay', paymentUnionpay],
    ['Rocket', paymentRocket],
    ['OKash', paymentPartnerOne],
  ]
  const verifiedBottom = [
    ['bKash', paymentBkash],
    ['Tap', paymentPartnerTwo],
    ['Islamic Wallet', paymentPartnerThree],
    ['Nagad', paymentNagad],
    ['mCash', paymentPartnerSeven],
    ['UPay', paymentUpay],
    ['CellFin', paymentPartnerFour],
  ]
  const renderRow = (items, key) => (
    <div className={`partner-row ${key}`}>
      {items.map(([name, image], index) => (
        <div className="brand-card" key={`${name}-${index}`}><img src={image} alt={name} loading="lazy" /></div>
      ))}
    </div>
  )
  return (
    <section className="brand-section">
      <div className="container">
        <div className="partner-shell paystation-shell">
          {renderRow(firstRow, 'paystation-row')}
          {renderRow(secondRow, 'bank-row')}
          <div className="verification-label"><span>Verified by</span><img src={paymentPartnerVerified} alt="" loading="lazy" /></div>
        </div>
        <div className="partner-shell eps-shell">
          {renderRow(verifiedTop, 'verified-row')}
          {renderRow(verifiedBottom, 'verified-row')}
          <div className="paywith-label">Pay With</div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="footer-logo-link" href="#home" aria-label="Inforisen home"><img src={logo} alt="Inforisen" /></a>
            <p>We are the World&apos;s best and cheapest wholesale SMM Panel services provider. All of our panels are cost-effective and genuine, with no bots or fake content.</p>
          </div>
          <div className="footer-social">
            <h3>Follow Us On Social Media</h3>
            <div>
              {[
                ['Facebook', 'https://facebook.com', facebook],
                ['Instagram', 'https://instagram.com', instagram],
                ['LinkedIn', 'https://linkedin.com', linkedin],
                ['X', 'https://x.com', serviceX],
                ['TikTok', 'https://tiktok.com', tiktok],
                ['Telegram', 'https://telegram.org', serviceTelegram],
              ].map(([label, url, image]) => (
                <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label}><img src={image} alt="" loading="lazy" /></a>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-links">
          <div><h3>Address</h3><p>Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh</p><h3>Email</h3><p>info@dummy.com</p></div>
          <div><h3>Quick Links</h3><a href="#home">Home</a><a href="#services">Services</a><a href="#signup">Sign Up</a></div>
          <div><h3>Help</h3><a href="#features">API</a><a href="#payments">Payment Method</a><a href="#blogs">Blog</a><a href="#how-to-use">Tutorial Video</a></div>
          <div><h3>Our Services</h3><a href="#services">Facebook SMM Panel</a><a href="#services">YouTube SMM Channel</a><a href="#services">TikTok SMM Channel</a><a href="#services">X (Twitter) SMM Channel</a><a href="#services">Telegram SMM Channel</a><a href="#services">Spotify SMM Channel</a></div>
          <div><h3>Service Area</h3><a href="#countries">SMM Panel BD</a><a href="#countries">SMM Panel UK</a><a href="#countries">SMM Panel India</a><a href="#countries">SMM Panel Indonesia</a><a href="#countries">SMM Panel Thailand</a><a href="#countries">SMM Panel Pakistan</a></div>
        </div>
        <div className="copyright"><span>© Copyright 2026 inforisen | Owned and Operated by IT ORM | Trade License (TRAD/CHTG/001212/2025)</span><div><a href="#footer">Privacy Policy</a><a href="#footer">Terms &amp; Conditions</a></div></div>
      </div>
      <div className="footer-wordmark" aria-hidden="true"><img src={logo} alt="" /></div>
    </footer>
  )
}

function App() {
  const [isLight, setIsLight] = useState(false)
  useEffect(() => {
    document.documentElement.classList.toggle('light-theme', isLight)
  }, [isLight])
  return (
    <>
      <Header isLight={isLight} setIsLight={setIsLight} />
      <main>
        <Hero />
        <GrowthPlatform />
        <Services />
        <HowToUse />
        <Payments />
        <Features id="features" />
        <ProviderStory />
        <KeyPower />
        <SocialMediaMarketing />
        <AffiliatePanel />
        <WhyUsersChooseUs />
        <Features id="features-more" />
        <Testimonials />
        <Countries />
        <FAQ />
        <Blogs />
        <BrandPayments />
      </main>
      <Footer />
    </>
  )
}

export default App
