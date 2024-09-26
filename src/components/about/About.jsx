import React from "react";
import styles from "./About.module.css";
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';

export const About = () => {
  return (
    <div className={styles.about}>
      <VerticalTimeline lineColor="var(--color-text)">
        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: 'var(--color-yellow)', color: 'var(--color-white)', boxShadow: 'none', borderTop: '8px solid var(--color-dark)' }}
          contentArrowStyle={{ borderRight: '7px solid var(--color-yellow)' }}
          date="2011 - present"
          iconStyle={{ background: 'var(--color-yellow)', color: 'var(--color-dark)' }}
        >
          <h3 className="vertical-timeline-element-title" style={{ color: 'black' }}>Job Title</h3>
          <h4 className="vertical-timeline-element-subtitle" style={{ color: 'black' }}>Company Name</h4>
          <p style={{ color: 'black' }}>
            Description of the job and responsibilities.
          </p>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: 'var(--color-yellow)', color: 'var(--color-white)', boxShadow: 'none', borderTop: '8px solid var(--color-dark)' }}
          contentArrowStyle={{ borderRight: '7px solid var(--color-yellow)' }}
          date="2010 - 2011"
          iconStyle={{ background: 'var(--color-yellow)', color: 'var(--color-dark)' }}
        >
          <h3 className="vertical-timeline-element-title" style={{ color: 'black' }}>Job Title</h3>
          <h4 className="vertical-timeline-element-subtitle" style={{ color: 'black' }}>Company Name</h4>
          <p style={{ color: 'black' }}>
            Description of the job and responsibilities.
          </p>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: 'var(--color-yellow)', color: 'var(--color-white)', boxShadow: 'none', borderTop: '8px solid var(--color-dark)' }}
          contentArrowStyle={{ borderRight: '7px solid var(--color-yellow)' }}
          date="2008 - 2010"
          iconStyle={{ background: 'var(--color-yellow)', color: 'var(--color-dark)' }}
        >
          <h3 className="vertical-timeline-element-title" style={{ color: 'black' }}>Job Title</h3>
          <h4 className="vertical-timeline-element-subtitle" style={{ color: 'black' }}>Company Name</h4>
          <p style={{ color: 'black' }}>
            Description of the job and responsibilities.
          </p>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          className="vertical-timeline-element--education"
          contentStyle={{ background: 'var(--color-yellow)', color: 'var(--color-white)', boxShadow: 'none', borderTop: '8px solid var(--color-dark)' }}
          contentArrowStyle={{ borderRight: '7px solid var(--color-yellow)' }}
          date="April 2013"
          iconStyle={{ background: 'var(--color-yellow)', color: 'var(--color-dark)' }}
        >
          <h3 className="vertical-timeline-element-title" style={{ color: 'black' }}>Job Title</h3>
          <h4 className="vertical-timeline-element-subtitle" style={{ color: 'black' }}>Company Name</h4>
          <p style={{ color: 'black' }}>
            Description of the job and responsibilities.
          </p>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          className="vertical-timeline-element--education"
          contentStyle={{ background: 'var(--color-yellow)', color: 'var(--color-white)', boxShadow: 'none', borderTop: '8px solid var(--color-dark)' }}
          contentArrowStyle={{ borderRight: '7px solid var(--color-yellow)' }}
          date="November 2012"
          iconStyle={{ background: 'var(--color-yellow)', color: 'var(--color-dark)' }}
        >
          <h3 className="vertical-timeline-element-title" style={{ color: 'black' }}>Job Title</h3>
          <h4 className="vertical-timeline-element-subtitle" style={{ color: 'black' }}>Company Name</h4>
          <p style={{ color: 'black' }}>
            Description of the job and responsibilities.
          </p>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          className="vertical-timeline-element--education"
          contentStyle={{ background: 'var(--color-yellow)', color: 'var(--color-white)', boxShadow: 'none', borderTop: '8px solid var(--color-dark)' }}
          contentArrowStyle={{ borderRight: '7px solid var(--color-yellow)' }}
          date="2002 - 2006"
          iconStyle={{ background: 'var(--color-yellow)', color: 'var(--color-dark)' }}
        >
          <h3 className="vertical-timeline-element-title" style={{ color: 'black' }}>Job Title</h3>
          <h4 className="vertical-timeline-element-subtitle" style={{ color: 'black' }}>Company Name</h4>
          <p style={{ color: 'black' }}>
            Description of the job and responsibilities.
          </p>
        </VerticalTimelineElement>
      </VerticalTimeline>
    </div>
  );
};