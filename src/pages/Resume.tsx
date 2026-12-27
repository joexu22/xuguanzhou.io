import { ABOUT, AUTHOR, BUILD_DATE, EMAIL_ADDRESS, formatDate, LOCATION, NICKNAME, PHONE_NUMBER } from '../site'

export function Resume() {
  return (
    <>
      <div className="col-xs-12 text-center">
        <section className="call-sign">
          {/* nice business card like information */}
          <div className="col-xs-12">
            <a className="profile-image" href="/">
              <img src="/theme/images/profile.png"
                alt="Joe Xu" style={{ width: 100, border: '1px solid rgba(150, 150, 150, 1)', borderRadius: '100%', padding: 3 }} />
            </a>
          </div>
          <div className="col-xs-12">
            <i className="fa fa-globe" /> {LOCATION}{' '}
            <i className="fa fa-globe" />
          </div>
          <div className="col-xs-12">
            <i className="fa fa-phone" /> {PHONE_NUMBER} <i className="fa fa-flip-horizontal fa-phone" />
          </div>
          <div className="col-xs-12">
            <i className="fa fa-envelope-o" /> {EMAIL_ADDRESS} <i className="fa fa-envelope-o" />
          </div>
          <div className="col-xs-12">
            <i className="fa fa-calendar" /> Last Updated : {formatDate(BUILD_DATE)} <i className="fa fa-calendar" />
          </div>
        </section>
      </div>
      <article className="resume-form">
      <div className="row">
        <div className="col-xs-6 text-center">
          <h1><strong>{AUTHOR} - "{NICKNAME}" </strong></h1>
        </div>
        <div className="col-xs-6 text-center">
          <div className="icon-list">
            <h1>
              <a href="https://github.com/joexu22" className="fa fa-github" aria-label="GitHub" />{' '}
              <a href="https://www.linkedin.com/in/guanzhou-xu/" className="fa fa-linkedin" target="_blank" rel="noopener" aria-label="LinkedIn" />{' '}
              <a href="https://x.com/JoeGXu" className="fa fa-twitter" target="_blank" rel="noopener" aria-label="X (Twitter)" />{' '}
              <a href="/" className="fa fa-globe" aria-label="Home" />{' '}
              <a href="/contact/" className="fa fa-envelope-o" aria-label="Contact" />{' '}
            </h1>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-xs-12 col-sm-12 col-md-offset-1 col-md-10 col-lg-offset-2 col-lg-8 text-center">
          <div className="page">
            <article className="page-content">
              <div style={{ textAlign: 'center' }}> {ABOUT} </div>
            </article>
          </div>
        </div>
      </div>
      <div className="row">
        <header className="section-header">
          <h2>Work Experience</h2>
        </header>
        <h3>Founder &amp; Principal Software Engineer, 2022-present</h3>
        <h4>Xu Capital LLC at Alpharetta, GA</h4>
        <h3>Applied AI</h3>
        <h4>Build AI applications from prototype through delivery: story development, book production, and automated video publishing</h4>
        <h4>Built a comic-production agent pairing a low-cost language model with a vision model that reviews generated panels</h4>
        <h4>Developed a Neo4j/Postgres story-mapping tool that tracks character relationships and knowledge to catch plot inconsistencies</h4>
        <h4>Built MCP (Model Context Protocol) servers for desktop control and creative workflows</h4>
        <h4>Deployed open models on rented GPUs; compared self-hosted inference against hosted APIs on quality, speed, and cost</h4>
        <br />
        <h3>Software Consultant, 2018-2022</h3>
        <h4>Gold Coast IT Solutions (GCIT) at Reston, VA / Remote</h4>
        <h3>Johnson &amp; Johnson, Ethicon (2020-2022, Remote)</h3>
        <h4>Helped build an Azure serverless data pipeline connecting medical-device data to backend services in a HIPAA-regulated environment</h4>
        <h4>Provisioned infrastructure with Terraform, built Jenkins CI/CD, and managed dev-to-production releases within compliance controls</h4>
        <h4>Mentored incoming developers; contributed to a cloud migration finished in 1.5 years against a 2-3 year plan</h4>
        <h3>Education Nonprofit Experience (2018-2020, Reston, VA)</h3>
        <h4>Worked on prototype graphical databases relating to critical infrastructure</h4>
        <h4>Assisted in the architecture of vital business decisions</h4>
        <h4>Maintained and improved a statistical package used by high impact decision makers</h4>
        <h4>Developed authorization and authentication features for internal APIs</h4>
        <h4>Migrated legacy Java enterprise application to AWS (Amazon Web Services)</h4>
        <br />
        <h3>Computer Science Co-Op, 2015-2016</h3>
        <h4>ADTRAN, INC. at Huntsville, AL</h4>
        <h3>3 Term Co-Op</h3>
        <h4>Software Development Engineer</h4>
        <h4>Embedded Software Engineer</h4>
        <h4>Design Verification Test (DVT) Engineer</h4>
        <h3>Experience</h3>
        <h4>Evaluated and advocated software design solutions with senior stakeholders</h4>
        <h4>Developed cloud-based APIs pushed into the field (allegedly serving millions)</h4>
        <h4>Read, refactored, and debugged embedded hardware code for fiber-optic switching devices</h4>
        <h4>Designed and built an automation test suit for networking hardware/software</h4>
        <h4>Troubleshot, maintained, and built server racks of networking equipment</h4>
      </div>
      <div className="row">
        <header className="section-header">
          <h2>Skills</h2>
        </header>
        <h4>Programming - Scripting, Object-Oriented, Test-Driven Development, Agentic Programming</h4>
        <h4>Computer Science - Theory and Architecture</h4>
        <h4>Mathematics - Discrete Math, Basic Real Analysis</h4>
        <h4>Liberal Arts Background - Ethics, Humanities, "Great Works"</h4>
        <h4>Multicultural Background - Chinese/American</h4>
        <h4>Spirituality - Chasing my calling</h4>
        <h4>Middle Age - Young enough to still strive, wise enough to know I don't know anything</h4>
      </div>
      <div className="row">
        <header className="section-header">
          <h2>Education</h2>
        </header>
        <h3>Bachelor of Science in Computer Science</h3>
        <h4>The University of Alabama &bull; Tuscaloosa, Alabama</h4>
        <h5>Cumulative GPA : 3.43/4.00</h5>
        <h5>Honors College</h5>
        <h5>National Merit Scholar</h5>
        <h3>High School Diploma</h3>
        <h4>Chandler Preparatory Academy &bull; Chandler, Arizona</h4>
        <h5>Cumulative GPA : 3.83/4.00</h5>
        <h5>Liberal Arts Education</h5>
        <h5>Math Honors</h5>
        <h5>Coach's Award (football)</h5>
      </div>
      <div className="row">
        <header className="section-header">
          <h2>Activities</h2>
        </header>
        <h3>Education</h3>
        <h4>Fueling my curiosity</h4>
        <h4>Seeking discussion</h4>
        <h3>Watching the Singularity Unfold</h3>
        <h4>Front-row seat, live commentary</h4>
        <h4>Jestermaxxing on X (<a href="https://x.com/JoeGXu" target="_blank" rel="noopener">@JoeGXu</a>)</h4>
        <h3>Worldbuilding</h3>
        <h4>Writing novels and comics, building original IP</h4>
        <h4>Some of it isn't safe for the résumé</h4>
      </div>
      <div className="row">
        <header className="section-header">
          <h2>Hobbies</h2>
        </header>
        <h3>Machine Learning Enthusiast</h3>
        <h4>Vibing with AI</h4>
        <h4>Already passed the Turning Test in my book</h4>
        <h3>Leisure/Philosophy</h3>
        <h4>I owe my career to the liberal arts</h4>
      </div>
      </article>
    </>
  )
}
