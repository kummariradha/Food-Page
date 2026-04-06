import React, { useEffect, useState } from "react";

import { FaFacebookF, FaYoutube, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { 
  banner, 
  frAbout1, 
  frAbout2, 
  frAbout3, 
  investmentImg, 
  top, 
  whyImage, 
  whyImg2, 
  winner, 
  yr2021, 
  yr2023, 
  top100, 
  topPlaces 
} from "../../assets"; 

import './banner.css';

function Banner() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "why", "investment", "own", "get"];
      let current = "about";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    if (e) e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80, 
        behavior: "smooth"
      });
      setActiveSection(targetId);
    }
  };


    
     

    




  return (
    <div className="banner-page-container">
      {/* HERO SECTION */}
      <div className="video-container">
        <video autoPlay loop muted width="100%" className='height' playsInline>
          <source src={banner} type="video/mp4" />
        </video>
        <div className="overlay">
          <h1 className="video-heading">Bringing America's Favorite <br/> Flavors to India</h1>
          <p className="subheading">Start Your Wing Zone Franchise Today</p>
        </div>
      </div>

      <div className="app-content">
        {/* NAVBAR */}
        <div className="nav-wrapper sticky">
          <nav className="navbar-pill">
            <a href="#about" onClick={(e) => handleNavClick(e, 'about')} className={activeSection === 'about' ? 'active' : ''}>ABOUT US</a>
            <a href="#why" onClick={(e) => handleNavClick(e, 'why')} className={activeSection === 'why' ? 'active' : ''}>WHY WINGZONE</a>
            <a href="#investment" onClick={(e) => handleNavClick(e, 'investment')} className={activeSection === 'investment' ? 'active' : ''}>INVESTMENT</a>
            <a href="#own" onClick={(e) => handleNavClick(e, 'own')} className={activeSection === 'own' ? 'active' : ''}>OWN THE ZONE</a>
            <a href="#get" onClick={(e) => handleNavClick(e, 'get')} className={activeSection === 'get' ? 'active' : ''}>GET STARTED</a>
          </nav>
        </div>


       

        {/* =========================================
            1. ABOUT US SECTION
        ========================================= */}
        <section id="about" className="section-container">
          <h1 className="main-title">ABOUT US</h1>
          
          <div className="about-text-content">
            <h3 className="section-subtitle">
              Chicken Wings Franchise with a Flavorholic Story
            </h3>
            <p className="body-text text-justify">
              Necessity is the mother of invention. Founders Matt Freidman and Adam Scott grew up in upstate New York so when they ventured off to college in Florida they missed a few things from home. As students at the University of Florida, one thing they craved on game day was the crispy, flavorful wings from home. They decided that if they couldn’t find them, they would create them. “If there are no decent wings in Gainesville, we’ll just have to make our own.” so each evening, Matt and Adam commandeered their fraternity house kitchen to serve as a chicken wing laboratory. Into the night, they developed flavor ideas and served the hot wings to a house full of willing taste testers. Little did they know that their “research assignment” would one day become an international franchise operation. One by one they perfected recipes that years later would become <span className="highlight-orange">Wing Zone's trademark flavors.</span>
            </p>
            <p className="body-text text-justify">
              Thirty years later, their initial concept has exploded into a wing empire that has amassed an impressive following throughout the country and now the world. Our customers continually come back to us because of our 18 award-winning flavors and impressive guest-focused customer service. We were named a 2019 Fast Casual Top 100 Mover & Shaker and as we continue to expand, we are looking for driven entrepreneurs to help us bring our concept into new communities across the globe.
            </p>
          </div>

          <div className="images-cta-overlay">
             <div className="cta-box-horizontal cta-about">
               <h2 className="cta-heading-large">
                 <span className="light-text">Ready To Get Into </span> <br className="mobile-only" /> The Flavor Game?
               </h2>
               <button className="cyan-btn" onClick={() => handleNavClick(null, 'get')}>Contact Us to Get Started</button>
             </div>
             <img src={frAbout3} alt="Wings" className="cta-wings-img" />
          </div>

          <div className="about-grid-content">
             <div className="grid-row">
                <div className="grid-image grid-image-left">
                   <img src={investmentImg} alt="New Era" className="hover-scale" />
                </div>
                <div className="grid-text text-justify">
                   <h2 className="side-title">A New Era</h2>
                   <p className="body-text">
                     In 2021 Capriotti's Sandwich Shop, Inc's leadership acquired Wing Zone. Jason Smylie, President and Ashley Morris, CEO, were well acquainted with Wing Zone and had formed a friendship with Matt and Adam over the years. The vision of the acquisition was to take Wing Zone to a national level and create efficient operations with multi-unit franchising opportunities. By applying the proven systems and processes from Capriotti's, as well as leveraging national vendor relationships, Wing Zone has quickly become a national brand.
                   </p>
                   <p className="body-text">
                     Creating efficiencies in operation has been at the forefront of the growth opportunities for the Wing Zone brand. Refining the menu, updating the image and investing in the latest and greatest technology, <span className="highlight-orange">Wing Zone</span> 2.0 was successfully launched in July 2022.
                   </p>
                </div>
             </div>

             <div className="grid-row reverse-row">
                <div className="grid-text padding-right text-justify">
                   <h2 className="side-title">A Favorite Among Family & Friends</h2>
                   <p className="body-text">
                     Today, <span className="highlight-orange">Wing Zone</span> is more than a franchise brand. It holds a special place in the hearts of wing lovers and flavor fanatics - who we like to call Flavorholics™. In our early days, our guests loved the flavors so much that they began asking that our other menu favorites be flavored like their wings - what Wing Zone now calls Flavor Fuze™. We are a family favorite as well as a go-to spot for friends. Our menu consists of something for just about everyone, our environment is warm and friendly, and we proudly own the lunch, dinner, and late night crowds in the QSR franchise environment.
                   </p>
                   <p className="body-text">
                     Having grown to over 80 restaurants in 5 countries, we have not kept still. We continue to develop new formats and flavors to give their Flavorholics the best wing experience on the planet. We hope you're ready to join us.
                   </p>
                </div>
                <div className="grid-image grid-image-right">
                   <img src={frAbout2} alt="Favorite among family" className="hover-scale" />
                </div>
             </div>

             <div className="grid-row">
                <div className="grid-image grid-image-left">
                   <img src={frAbout3} alt="Hall of Famers" className="hover-scale" />
                </div>
                <div className="grid-text text-justify">
                   <h2 className="side-title" style={{borderBottom: '4px solid #ff5722', display: 'inline-block', paddingBottom: '8px'}}>Hall of Famers</h2>
                   <p className="body-text mt-20">
                     <span className="highlight-orange">Wing Zone's</span> flavors have been recognized as the Festival Favorite at the National Buffalo Wing Festival, where Buffalo Bliss was the official flavor for the wing-eating competition. Wing Zone has also received awards for Hot Shot, Thai Chili, and Garlic Parm.
                   </p>
                </div>
             </div>
          </div>
        </section>

        {/* =========================================
            2. WHY WINGZONE SECTION
        ========================================= */}
        <section id="why" className="section-container">
          <h1 className="main-title">WHY WINGZONE</h1>

          <div className="why-text-content pt-20">
            <h2 className="massive-black-title" style={{fontSize: '22px'}}>OUR SUPPORT</h2>
            <h3 className="dark-bold-subtitle" style={{marginTop: '5px'}}>
              Training & Marketing Resources for Your Chicken Wing Franchise
            </h3>
            <p className="body-text text-justify">
              When entrepreneurs decide to go into business with us and join the Wing Zone family, we recognize that this is a major decision on their part. In turn, we want to do everything we can to ensure a successful partnership. After all, our success is dependent on the success of our franchise owners. That's why we provide each of our new franchise partners unrivaled support to help them reach exciting heights with our company.
            </p>

            <p className="bold-text">
              Our franchise development team will assist you with:
            </p>
            <ul className="styled-list">
              <li>Site selection</li>
              <li>Build-out of your new location, including ordering equipment, furniture, signage, and more</li>
              <li>Build a customized marketing plan</li>
              <li>Ongoing support after you're up and running</li>
            </ul>
            <p className="body-text">
              We'll also provide you with marketing, training, and business coaching, and we offer comprehensive training on all aspects of running a restaurant. All of this will help to further develop necessary skills and enhance relevant areas of knowledge.
            </p>

            <h3 className="dark-bold-subtitle mt-20">
              Advanced Financial Management Tools
            </h3>
            <p className="body-text">
              Wing Zone is excited to offer a customized financial management platform and training modules that were specifically developed to help new owners manage their financial performance. Fully understanding your business's financial standing and capabilities will help you make stronger, more targeted decisions about the future.
            </p>
          </div>

          <div className="box-cta-orange outline-box" style={{marginBottom: '40px', marginTop: '30px'}}>
             <div>
                <h3 className="cta-heading-medium">Stand Out Among The Rest</h3>
                <p className="cta-sub">and get in touch with our franchise development team today.</p>
             </div>
             <button className="cyan-btn" onClick={() => handleNavClick(null, 'get')}>Contact Us to Get Started</button>
          </div>
        </section>

        {/* STATS BAR 1 */}
        <div className="stats-container-full bg-dark">
            <div className="stats-container-inner">
                <div className="stat-box">
                  <h2>25+ Years</h2>
                  <p>of Perfecting Our<br/>Award Winning Flavors</p>
                </div>
                <div className="stat-box highlight-stat">
                  <h2>75Lakhs</h2>
                  <p>Average<br/>Opening Cost</p>
                </div>
                <div className="stat-box">
                  <h2>50%</h2>
                  <p>of Orders are<br/>Take-Out/Delivery</p>
                </div>
                <div className="stat-box hidden-mobile" style={{textAlign: 'right'}}>
                  <button className="view-inv-btn" onClick={() => handleNavClick(null, 'investment')}>View Investment</button>
                </div>
            </div>
        </div>

        <section className="section-container pb-0">
           <div className="two-col-layout" style={{alignItems: 'flex-start'}}>
              <div className="col-50 padding-right">
                 <h3 className="dark-bold-subtitle" style={{fontSize:'22px'}}>Market Identification</h3>
                 <p className="body-text text-justify">Wing Zone takes a partner-driven approach to developing a market. Most prospective owners come to us with an area in mind where they want to open their new location. Our team will analyze your preferred area and then provide you with an in-depth analysis.</p>
                 <p className="body-text">Our team also uses advanced real estate technology to look at various other characteristics of the proposed area. These characteristics include:</p>
                 <ul className="styled-list body-text">
                    <li>Demographics</li>
                    <li>Cellular data</li>
                    <li>Psychographics</li>
                    <li>Sales trends of competitors</li>
                    <li>Traffic data</li>
                 </ul>
                 <p className="body-text">This information provides us with the data we need to select the perfect location for your new restaurant, which is the key to success.</p>
              </div>
              <div className="col-50">
                 <img src={whyImage ? whyImage : investmentImg} className="rounded-img hover-scale w-full" alt="Market Identification" style={{marginBottom:'20px', maxHeight:'350px'}} />
                 <div className="box-cta-light-orange" style={{marginTop: '0px'}}>
                    <span className="cta-highlight-cyan" style={{fontSize: '18px', fontWeight: 'bold'}}>Ready to get started? </span>
                    Visit our <a href="#own" onClick={(e) => handleNavClick(e, 'own')}>Steps to Own The Zone</a> page to learn more about how you can become the proud owner of a Wing Zone franchise location.
                 </div>
              </div>
           </div>

           {/* FOOD & FLAVORS */}
           <div className="two-col-layout padding-top-extra pb-10">
              <div className="col-70">
                 <h1 className="massive-black-title">FOOD & FLAVORS</h1>
                 <h3 className="dark-bold-subtitle">Our Chicken Wing Franchise Offers Something for Everyone</h3>
                 <p className="body-text text-justify">When you join our chicken restaurant franchise, you are backed by a name that customers have come to associate with the best flavor options in the industry. Wing Zone was named a 2019 Fast Casual Top 100 Mover & Shaker and has been featured at the National Buffalo Wing Festival.</p>
                 <p className="bold-text">SOME OF OUR MOST POPULAR MENU ITEMS INCLUDE:</p>
                 <ul className="styled-list body-text">
                    <li>Wings: Original, Boneless, or Breaded</li>
                    <li>Hand-Breaded Tenders: Marinated with our Zesty Breading</li>
                 </ul>
                 <div className="box-cta-orange outline-box mt-20">
                    <div>
                        <h3 className="cta-heading-medium">Stand Out Among The Rest</h3>
                        <p className="cta-sub">and get in touch with our franchise development team today.</p>
                    </div>
                    <button className="cyan-btn" onClick={() => handleNavClick(null, 'get')}>Contact Us to Get Started</button>
                 </div>
              </div>
              <div className="col-30">
                 <div className="orange-block-cta h-full flex-col">
                    <p className="ob-text">10 STEPS TO</p>
                    <h3 className="ob-title">OWN THE ZONE</h3>
                    <button className="white-btn-orange-text" onClick={() => handleNavClick(null, 'own')}>Learn More</button>
                 </div>
              </div>
           </div>
        </section>

        {/* STATS BAR 2 */}
        <div className="stats-container-full bg-dark">
            <div className="stats-container-inner">
                <div className="stat-box">
                  <h2>25+ Years</h2>
                  <p>of Perfecting Our<br/>Award Winning Flavors</p>
                </div>
                <div className="stat-box highlight-stat">
                  <h2>$500k**</h2>
                  <p>Average<br/>Opening Cost</p>
                </div>
                <div className="stat-box">
                  <h2>85%</h2>
                  <p>of Orders are<br/>Take-Out/Delivery</p>
                </div>
                <div className="stat-box hidden-mobile" style={{textAlign: 'right'}}>
                  <button className="view-inv-btn" onClick={() => handleNavClick(null, 'investment')}>View Investment</button>
                </div>
            </div>
        </div>

        <section className="section-container pb-0">
           <div className="two-col-layout" style={{alignItems: 'center'}}>
              <div className="col-50">
                  <h3 className="dark-bold-subtitle">For the complete menu and current offers, visit <span className="highlight-orange" style={{cursor: 'pointer', textDecoration: 'underline'}}>Menu Page</span></h3>
                  <div className="box-cta-light-orange" style={{marginTop: '30px'}}>
                     <span className="cta-highlight-cyan" style={{fontSize: '22px', fontWeight: 'bold'}}>Ready to get started? </span><br/>
                     Visit our <a href="#own" onClick={(e) => handleNavClick(e, 'own')}>Steps to Own The Zone</a> page to learn more about how you can become the proud owner of a Wing Zone franchise location.
                  </div>
              </div>
              <div className="col-50">
                  <img src={whyImg2} className="rounded-img hover-scale" alt="Brown Bags" style={{maxHeight:'250px', width: '100%', objectFit: 'cover'}} />
              </div>
           </div>

           <div className="two-col-layout pt-20 pb-20">
              <div className="col-70">
                 <h1 className="massive-black-title">MULTI-UNIT GROWTH OPPORTUNITIES</h1>
                 <p className="body-text text-justify">With 90% of our existing franchise partners developing, and 100% of new franchise partners developing three or more units, we are the perfect match to begin your franchise journey or add to your existing portfolio.</p>
                 <p className="body-text text-justify">Whether you're an industry veteran or new to the restaurant business, now's the time to join the fan-favorite chicken wing franchise with a system built to optimize multi-unit operations. Our Area Development Agreement allows franchise partners to identify a market growth strategy for three or more restaurants.</p>
                 <p className="body-text text-justify">From site selection through the opening and beyond, we are working with you. Our systems and processes are best in class. They were built for multi-unit operators with efficiency, scalability and profitability built right in.</p>
                 <p className="body-text">Wing Zone is opening restaurants in new markets across the US. Territories are going fast, find your location!</p>
              </div>
              <div className="col-30">
                 <div className="orange-block-cta h-full flex-col">
                    <p className="ob-text">10 STEPS TO</p>
                    <h3 className="ob-title">OWN THE ZONE</h3>
                    <button className="white-btn-orange-text mt-20" onClick={() => handleNavClick(null, 'own')}>Learn More</button>
                 </div>
              </div>
           </div>
        </section>

        {/* MASSIVE FAN APPEAL BANNER */}
        <div className="banner-outline-container">
           <div className="banner-outline">
              <div className="bo-text-col">
                 <h2>MASSIVE FAN APPEAL</h2>
                 <p>JOIN THE BRAND THAT HAS</p>
              </div>
              <button className="cyan-btn" onClick={() => handleNavClick(null, 'get')}>Get Started</button>
           </div>
        </div>

        {/* INVESTMENT INFORMATION BANNER */}
        <div className="banner-mustard-wrapper">
           <div className="banner-mustard">
              <div className="banner-mustard-inner">
                 <h2>Investment Information</h2>
                 <button className="orange-btn" onClick={() => handleNavClick(null, 'investment')}>Review Numbers</button>
              </div>
           </div>
        </div>

        {/* =========================================
            3. INVESTMENT SECTION
        ========================================= */}
        <section id="investment" className="section-container investment-section pb-0">
           <div className="two-col-layout" style={{alignItems: 'center', marginBottom: '40px'}}>
              <div className="col-50 padding-right">
                 <h1 className="main-title-shadow inline-title" style={{marginTop:0}}>INVESTMENT</h1>
                 <h3 className="dark-bold-subtitle" style={{marginTop:'10px', fontSize:'22px'}}>Financial Requirements for Our Chicken Franchise</h3>
                 <p className="body-text text-justify">One of the most common questions prospective franchise owners have when inquiring about our chicken wing franchise opportunity is about the financial commitment. Wing Zone is proud to offer low start-up costs for new owners. Our development team suggests that you take the time to thoroughly review our Franchise Disclosure Document (FDD) to fully understand the commitment. We've pulled some of the most relevant information and included it below. Take a look and reach out to us at <strong>(855) 928-3580</strong> if you have any questions.</p>
              </div>
              <div className="col-50">
                 <img src={frAbout1} className="rounded-img hover-scale" alt="Investment Interior" style={{maxHeight:'350px'}} />
              </div>
           </div>
           
           <div className="awards-container pt-20 pb-20">
              <h2 className="awards-title">OUR AWARDS</h2>
              <div className="awards-strip">
                 <img src={top} alt="Top 100 2020" />
                 <img src={winner} alt="Buffalo Wing Festival" />
                 <img src={topPlaces} alt="Top Work Places 2020" />
                 <img src={winner} alt="Franchise Innovation Winner 2021" />
                 <img src={yr2021} alt="Top Work Places 2021" />
                 <img src={yr2023} alt="Top 100 2023" />
                 <img src={top100} alt="Top 100 2024" />
              </div>
           </div>
        </section>

      </div> {/* App Content End */}

      {/* =========================================
          4. OWN THE ZONE SECTION
      ========================================= */}
      <section id="own" className="section-container own-timeline-section bg-white pt-20">
        <div className="app-content text-center">
            
            <h4 className="awards-subtitle">STEPS TO</h4>
            <h1 className="main-title-shadow inline-title no-mt mb-10 text-3xl">OWNERSHIP</h1>
            
            <p className="body-text max-w-3xl mx-auto mb-40 text-center">We’ve simplified the journey to owning a Wing Zone franchise into ten clear steps, guiding you from inquiry to grand opening.</p>
        </div>

        <div className="timeline-container app-content pb-40">
           <div className="timeline-line"></div>
           
           {/* STEP 1 */}
           <div className="timeline-item">
             <div className="timeline-spacer timeline-spacer-img">
                 <img src="https://www.wingzonefranchise.com/assets/2023/steps/inquiry.png" className="w-150-img float-down" alt="Inquiry" />
             </div>
             <div className="timeline-card">
                <span className="arrow-left"></span>
                <h5 className="step-tag">STEP 1</h5>
                <h4>Inquiry</h4>
                <p className="text-justify">You’ve got a love for chicken wings, you’re looking to start your own business, and you feel like you’d be a great fit for Wing Zone. Great! That’s exactly what we want to hear. After you’ve taken some time to explore our website, learn about our company, and assess the financial requirements, it’s time to get in touch with our franchise development team. Visit our Get Started page and fill out the form. We’ll get in touch with you soon to discuss your interest.</p>
             </div>
           </div>

           {/* STEP 2 */}
           <div className="timeline-item">
             <div className="timeline-card timeline-card-reverse">
                <span className="arrow-right"></span>
                <h5 className="step-tag">STEP 2</h5>
                <h4>Getting to Know You Call</h4>
                <p className="text-justify">Chemistry matters, so making sure you are a good fit for our company – and we are a good fit for you – is the primary intention of this initial phone discussion. Our team will gauge your interest in our chicken wings franchise, learn about your expectations, and answer any questions you may have. Some areas we will focus on including your timeline of how quickly you want to move, your financial situation, and what is driving you to open up a Wing Zone restaurant.</p>
             </div>
             <div className="timeline-spacer timeline-spacer-img">
                 <img src="https://www.wingzonefranchise.com/assets/2023/steps/phone.png" className="w-150-img float-down" alt="Phone" />
             </div>
           </div>

           {/* STEP 3 */}
           <div className="timeline-item">
             <div className="timeline-spacer timeline-spacer-img">
                 <img src="https://www.wingzonefranchise.com/assets/2023/steps/validation.png" className="w-150-img float-down" alt="Validation" />
             </div>
             <div className="timeline-card">
                <span className="arrow-left"></span>
                <h5 className="step-tag">STEP 3</h5>
                <h4>Validation & Due Diligence</h4>
                <p className="text-justify">After the “Getting to Know You” phone call, we’ll give you some time to review the Franchise Disclosure Document (FDD). Our next phone call will dive deeper into your interest and answer any new questions you may have. We’ll also discuss financial ability, available territories, and more.</p>
             </div>
           </div>

           {/* STEP 4 */}
           <div className="timeline-item">
             <div className="timeline-card timeline-card-reverse">
                <span className="arrow-right"></span>
                <h5 className="step-tag">STEP 4</h5>
                <h4>Financial Qualification</h4>
                <p className="text-justify">If you require financing, we’ll review with you the available options and can refer you to one of our financial partners.</p>
             </div>
             <div className="timeline-spacer timeline-spacer-img">
                 <img src="https://www.wingzonefranchise.com/assets/2023/steps/financial.png" className="w-150-img float-down" alt="Financial" />
             </div>
           </div>

           {/* STEP 5 */}
           <div className="timeline-item">
             <div className="timeline-spacer timeline-spacer-img">
                 <img src="https://www.wingzonefranchise.com/assets/2023/steps/pin.png" className="w-150-img float-down" alt="Territory" />
             </div>
             <div className="timeline-card">
                <span className="arrow-left"></span>
                <h5 className="step-tag">STEP 5</h5>
                <h4>Territory Determination</h4>
                <p className="text-justify">We will schedule a conference call with you and, using our analytics and your desired territory, we’ll identify the best search areas to begin site selection. If you haven’t yet done so, check out our Available Territories page to learn more about the areas that are currently open.</p>
             </div>
           </div>
           
           {/* STEP 6 */}
           <div className="timeline-item">
             <div className="timeline-card timeline-card-reverse">
                <span className="arrow-right"></span>
                <h5 className="step-tag">STEP 6</h5>
                <h4>Meet the Team</h4>
                <p className="text-justify">Held either remotely or in-person, this event will introduce you to some of our leadership team and people from various departments. This will be a great chance for you to get answers to questions you may have about the daily responsibilities, training, marketing, and more.</p>
             </div>
             <div className="timeline-spacer timeline-spacer-img">
                 <img src="https://www.wingzonefranchise.com/assets/2023/steps/meet.png" className="w-150-img float-down" alt="Meet" />
             </div>
           </div>

           {/* STEP 7 */}
           <div className="timeline-item">
             <div className="timeline-spacer timeline-spacer-img">
                 <img src="https://www.wingzonefranchise.com/assets/2023/steps/star.png" className="w-150-img float-down" alt="Star" />
             </div>
             <div className="timeline-card">
                <span className="arrow-left"></span>
                <h5 className="step-tag">STEP 7</h5>
                <h4>Execute Agreement</h4>
                <p className="text-justify">Today’s the day you will execute the development agreement! You will also schedule a real estate planning meeting and pay any fees.</p>
             </div>
           </div>

           {/* STEP 8 */}
           <div className="timeline-item">
             <div className="timeline-card timeline-card-reverse">
                <span className="arrow-right"></span>
                <h5 className="step-tag">STEP 8</h5>
                <h4>Site Selection & Build Out</h4>
                <p className="text-justify">It’s time to watch your new Wing Zone restaurant come to life! Throughout every stage of the process, you’ll work alongside our real estate and construction departments. This includes finding the location, negotiating the lease, construction, and getting set up for your opening.</p>
             </div>
             <div className="timeline-spacer timeline-spacer-img">
                 <img src="https://www.wingzonefranchise.com/assets/2023/steps/build.png" className="w-150-img float-down" alt="Build" />
             </div>
           </div>

           {/* STEP 9 */}
           <div className="timeline-item">
             <div className="timeline-spacer timeline-spacer-img">
                 <img src="https://www.wingzonefranchise.com/assets/2023/steps/training.png" className="w-150-img float-down" alt="Training" />
             </div>
             <div className="timeline-card">
                <span className="arrow-left"></span>
                <h5 className="step-tag">STEP 9</h5>
                <h4>Training</h4>
                <p className="text-justify">We want to make sure you can hit the ground running on day one, so we'll provide in-depth training to ensure you're fully prepared. Our three-phase program includes both corporate and local restaurant training. We'll also provide training at your restaurant before, during, and after your opening to ensure that you and your team are ready to deliver exceptional service right from the start.</p>
             </div>
           </div>

           {/* STEP 10 */}
           <div className="timeline-item">
             <div className="timeline-card timeline-card-reverse">
                <span className="arrow-right"></span>
                <h5 className="step-tag">STEP 10</h5>
                <h4>Grand Opening</h4>
                <p className="text-justify">Now that you've done the heavy lifting to get approved, find your location, and get your Wing Zone built, let's start making money! We'll be there during your opening to help work out any issues that arise and answer any questions you or your team may have. We'll also celebrate the start of your exciting journey with Wing Zone!</p>
             </div>
             <div className="timeline-spacer timeline-spacer-img">
                 <img src="https://www.wingzonefranchise.com/assets/2023/steps/open.png" className="w-150-img float-down" alt="Grand Opening" />
             </div>
           </div>
        </div>
      </section>

      {/* =========================================
          5. GET STARTED SECTION
      ========================================= */}
      {/*<section id="get" className="get-split-section pt-20" style={{ width: '100%', maxWidth: '100%', margin: 0, paddingBottom: 0 }}>
         <div className="awards-container pt-10 pb-10 text-center">
            <h1 className="main-title-shadow inline-title no-mt text-3xl">GET STARTED</h1>
            <p className="section-subtitle mt-10">Fill out the form and our team will contact you shortly.</p>
         </div>

         <div className="get-split-row" style={{ display: 'flex', height: '650px', width: '100%', maxWidth: '100%', margin: '0 auto' }}>
            <div className="get-split-left-overlay" style={{ flex: 1.5, position: 'relative', overflow: 'hidden', backgroundColor: '#050708' }}>
               <img src={investmentImg} alt="Wings" className="split-hero-img-full" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.9, zIndex: 1, objectFit: 'contain', width: '80%', height: '80%', minHeight: '500px' }} />
               <div className="get-split-left-content" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', position: 'absolute', top: 0, left: 0, width: '100%', zIndex: 2, padding: '50px 20px', boxSizing: 'border-box' }}>
                  <h2 className="split-headline tracking-widest text-white" style={{ fontSize: '2.5rem', fontWeight: 700, letterSpacing: '4px', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>TAKE THE FIRST STEP TO</h2>
                  <h1 className="split-subline text-orange italic" style={{ fontSize: '4.5rem', fontWeight: 900, fontStyle: 'italic', color: '#ff5722', letterSpacing: '1px', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>OWNING THE ZONE</h1>
               </div>
            </div>
            
            <div className="get-split-right-form" style={{ flex: 1, backgroundColor: '#11b7dd', padding: '50px 60px', display: 'flex', flexDirection: 'column', boxSizing: 'border-box' }}>
                  <h3 className="split-form-instruction" style={{ textAlign: 'left', marginBottom: '25px', fontSize: '18px', color: '#000', fontWeight: 'bold' }}>Fill out the form below to begin:</h3>
                  <form className="split-form w-full flex-col">
                     <input type="text" placeholder="*First Name" required style={{ width: '100%', padding: '10px 0', background: 'transparent', border: 'none', borderBottom: '1px solid #000', fontSize: '14px', fontWeight: 'bold', color: '#000', outline: 'none', marginBottom: '15px' }} />
                     <input type="text" placeholder="*Last Name" required style={{ width: '100%', padding: '10px 0', background: 'transparent', border: 'none', borderBottom: '1px solid #000', fontSize: '14px', fontWeight: 'bold', color: '#000', outline: 'none', marginBottom: '15px' }} />
                     <input type="email" placeholder="*Mail ID" required style={{ width: '100%', padding: '10px 0', background: 'transparent', border: 'none', borderBottom: '1px solid #000', fontSize: '14px', fontWeight: 'bold', color: '#000', outline: 'none', marginBottom: '15px' }} />
                     <input type="tel" placeholder="*Phone" required style={{ width: '100%', padding: '10px 0', background: 'transparent', border: 'none', borderBottom: '1px solid #000', fontSize: '14px', fontWeight: 'bold', color: '#000', outline: 'none', marginBottom: '15px' }} />
                     <input type="text" placeholder="*State" required style={{ width: '100%', padding: '10px 0', background: 'transparent', border: 'none', borderBottom: '1px solid #000', fontSize: '14px', fontWeight: 'bold', color: '#000', outline: 'none', marginBottom: '15px' }} />
                     <input type="text" placeholder="*Zip Code" required style={{ width: '100%', padding: '10px 0', background: 'transparent', border: 'none', borderBottom: '1px solid #000', fontSize: '14px', fontWeight: 'bold', color: '#000', outline: 'none' }} />
                     
                     <p className="italic-req text-left" style={{ fontSize: '12px', fontStyle: 'italic', marginTop: '15px', color: '#000' }}>*required field</p>
                     <p className="bold-req text-left font-bold" style={{ marginTop: '5px', marginBottom: '25px', color: '#000', fontSize: '15px' }}>Liquid Capital Required: ₹50 Lakhs - ₹1.7 Crore</p>
                     
                     <div className="text-center w-full" style={{ textAlign: 'center', marginTop: '10px' }}>
                        <button type="submit" className="border-btn-black hover-scale" style={{ background: 'transparent', border: '2px solid #000', padding: '12px 40px', fontWeight: 'bold', fontSize: '16px', color: '#000', cursor: 'pointer', transition: 'background-color 0.3s' }} onMouseOver={(e) => {e.target.style.backgroundColor='#000'; e.target.style.color='#fff'}} onMouseOut={(e) => {e.target.style.backgroundColor='transparent'; e.target.style.color='#000'}} onClick={(e) => { e.preventDefault(); alert("Form submitted!"); }}>Get Started</button>
                     </div>
                     
                     <p className="fine-print" style={{ fontSize: '10.5px', textAlign: 'left', marginTop: '30px', lineHeight: '1.4', color: '#000' }}>
                        By entering your information, you are agreeing to receive information about Wing Zone via text and email. You can opt-out at any time. No mobile information will be shared with third parties/affiliates for marketing/promotional purposes.
                     </p>
                  </form>
            </div>
         </div>
      </section>*/ } 


        <section id="get" className="get-section">
         <h1 className="main-title-shadow inline-title no-mt text-3xl">GET STARTED</h1>
            <p className="section-subtitle mt-10">Fill out the form and our team will contact you shortly.</p>
  
  <div className="get-container">

    {/* LEFT IMAGE SECTION */}
    <div className="get-left">
      <img  src="https://wzdemo.blazekebabs.com/images/franchise/takestep.png"  alt="wings" />

      <div className="left-overlay">
        <h2 className="h2">TAKE THE FIRST STEP TO</h2>
        <h1 className="h1">OWNING THE ZONE</h1>
      </div>
    </div>

    {/* RIGHT FORM */}
    <div className="get-right">
      <h3>Fill out the form below to begin:</h3>

      <form>
        <input type="text" placeholder="*First Name" />
        <input type="text" placeholder="*Last Name" />
        <input type="email" placeholder="*Mail ID" />
        <input type="tel" placeholder="*Phone" />
        <input type="text" placeholder="*State" />
        <input type="text" placeholder="*Zip Code" />

        <p className="small">*required field</p>
        <p className="bold">Liquid Capital Required: ₹50 Lakhs - ₹1.7 Crore</p>

        <button>Get Started</button>

        <p className="note">
          By entering your information, you agree to receive updates.
        </p>
      </form>
    </div>

  </div>
</section>




      {/* FOOTER */}
      <footer className="wz-footer" style={{ backgroundColor: '#01171c', color: '#fff', padding: '40px 60px' }}>
        <div className="footer-layout">
           <div className="footer-top-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div className="footer-nav-links" style={{ display: 'flex', gap: '30px', fontWeight: 'bold', fontSize: '14px', letterSpacing: '0.5px' }}>
                 <a href="#news" style={{ color: '#fff', textDecoration: 'none' }}>NEWS/FEED</a>
                 <a href="#nutrition" style={{ color: '#fff', textDecoration: 'none' }}>NUTRITIONAL INFORMATION</a>
                 <a href="#allergens" style={{ color: '#fff', textDecoration: 'none' }}>ALLERGEN INFO</a>
                 <a href="#franchising" className="red-highlight-link" style={{ color: '#e7603e', textDecoration: 'none' }}>FRANCHISING</a>
                 <a href="#careers" style={{ color: '#fff', textDecoration: 'none' }}>CAREERS</a>
                 <a href="#contact" style={{ color: '#fff', textDecoration: 'none' }}>CONTACT US</a>
              </div>
              <div className="footer-social-block" style={{ display: 'flex', alignItems: 'center', gap: '20px', fontWeight: 'bold' }}>
                 <span className="follow-text" style={{ fontSize: '14px' }}>FOLLOW US</span>
                 <div className="social-icons-list" style={{ display: 'flex', gap: '15px', fill: '#fff' }}>
                    {/*<span className="s-icon">F</span>
                    <span className="s-icon">net</span>
                    <span className="s-icon">utube</span>
                    <span className="s-icon">insta</span>*/}

                   
                   <div className="social-icons">
  <FaFacebookF className="s-icon" />
  <FaXTwitter className="s-icon" />
  <FaYoutube className="s-icon" />
  <FaInstagram className="s-icon" />
</div>

                 </div>
              </div>
           </div>
           
           <div className="footer-line" style={{ height: '1px', backgroundColor: '#333', margin: '30px 0' }}></div>

           <div className="footer-bottom-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="footer-countries" style={{ display: 'flex', gap: '15px' }}>
                 <button className="country-pill" style={{ background: '#0a2229', border: '1px solid transparent', color: '#fff', padding: '6px 15px', borderRadius: '6px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}><span className="c-flag">🇺🇸</span> USA</button>
                 <button className="country-pill active" style={{ background: '#0a2229', border: '1px solid #fff', color: '#fff', padding: '6px 15px', borderRadius: '6px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}><span className="c-flag">🇮🇳</span> INDIA</button>
                 <button className="country-pill" style={{ background: '#0a2229', border: '1px solid transparent', color: '#fff', padding: '6px 15px', borderRadius: '6px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}><span className="c-flag">🇵🇭</span> PHILIPPINES</button>
                 <button className="country-pill" style={{ background: '#0a2229', border: '1px solid transparent', color: '#fff', padding: '6px 15px', borderRadius: '6px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}><span className="c-flag">🇵🇦</span> PANAMA</button>
                 <button className="country-pill" style={{ background: '#0a2229', border: '1px solid transparent', color: '#fff', padding: '6px 15px', borderRadius: '6px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}><span className="c-flag">🇲🇾</span> MALAYSIA</button>
              </div>
              <div className="footer-legal-links" style={{ display: 'flex', gap: '30px', fontWeight: 'bold', fontSize: '14px' }}>
                 <a href="#accessibility" style={{ color: '#fff', textDecoration: 'none' }}>Accessibility</a>
                 <a href="#privacy" style={{ color: '#fff', textDecoration: 'none' }}>Privacy</a>
                 <a href="#terms" style={{ color: '#fff', textDecoration: 'none' }}>Terms</a>
              </div>
           </div>
        </div>
      </footer>

    </div>
  );
}

export default Banner;
