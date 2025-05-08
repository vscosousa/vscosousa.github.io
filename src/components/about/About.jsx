import React from "react";
import styles from "./About.module.css";
import { useTranslation } from "react-i18next";
import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import cne from "../../../assets/about/cne.png";
import essmf from "../../../assets/about/essmf.png";
import isep from "../../../assets/about/isep.png";
import mindera from "../../../assets/about/mindera.png";

export const About = () => {
  const { t } = useTranslation("about");

  return (
    <div className={styles.about}>
      {/* Timeline */}
      <VerticalTimeline lineColor="var(--color-border)">
        {/* SCOUT */}
        <VerticalTimelineElement
          className="vertical-timeline-element--education"
          contentStyle={{
            background: "var(--color-surface)",
            color: "var(--color-text)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            borderTop: "4px solid var(--color-primary)",
            borderRadius: "8px",
          }}
          contentArrowStyle={{ borderRight: "7px solid var(--color-surface)" }}
          date="2017 – 2020"
          iconStyle={{
            background: "#b7e2c8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          icon={
            <a href="https://www.escutismo.pt/" target="_blank" rel="noopener noreferrer">
              <img src={cne} alt="Scout" className={`${styles.timelineIcon} ${styles.cneIcon}`} />
            </a>
          }
        >
          <h3 className="vertical-timeline-element-title">{t("scoutTitle")}</h3>
          <h4 className="vertical-timeline-element-subtitle">{t("scoutOrg")}</h4>
          <p>{t("scoutText")}</p>
        </VerticalTimelineElement>

        {/* HIGH SCHOOL */}
        <VerticalTimelineElement
          className="vertical-timeline-element--education"
          contentStyle={{
            background: "var(--color-surface)",
            color: "var(--color-text)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            borderTop: "4px solid var(--color-primary)",
            borderRadius: "8px",
          }}
          contentArrowStyle={{ borderRight: "7px solid var(--color-surface)" }}
          date="2018 – 2021"
          iconStyle={{
            background: "#b7e2c8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          icon={
            <a href="https://ae-smfeira.pt/" target="_blank" rel="noopener noreferrer">
              <img src={essmf} alt="School" className={`${styles.timelineIcon} ${styles.essmfIcon}`} />
            </a>
          }
        >
          <h3 className="vertical-timeline-element-title">{t("highSchoolTitle")}</h3>
          <h4 className="vertical-timeline-element-subtitle">{t("highSchoolOrg")}</h4>
          <p>{t("highSchoolText")}</p>
        </VerticalTimelineElement>

        {/* UNIVERSITY */}
        <VerticalTimelineElement
          className="vertical-timeline-element--education"
          contentStyle={{
            background: "var(--color-surface)",
            color: "var(--color-text)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            borderTop: "4px solid var(--color-primary)",
            borderRadius: "8px",
          }}
          contentArrowStyle={{ borderRight: "7px solid var(--color-surface)" }}
          date="2022 – presente"
          iconStyle={{
            background: "#b7e2c8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          icon={
            <a href="https://www.isep.ipp.pt/" target="_blank" rel="noopener noreferrer">
              <img src={isep} alt="University" className={`${styles.timelineIcon} ${styles.isepIcon}`} />
            </a>
          }
        >
          <h3 className="vertical-timeline-element-title">{t("uniTitle")}</h3>
          <h4 className="vertical-timeline-element-subtitle">{t("uniOrg")}</h4>
          <p>{t("uniText")}</p>
        </VerticalTimelineElement>

        {/* INTERNSHIP */}
        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{
            background: "var(--color-surface)",
            color: "var(--color-text)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            borderTop: "4px solid var(--color-primary)",
            borderRadius: "8px",
          }}
          contentArrowStyle={{ borderRight: "7px solid var(--color-surface)" }}
          date="2025 (presente)"
          iconStyle={{
            background: "#b7e2c8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          icon={
            <a href="https://www.mindera.com" target="_blank" rel="noopener noreferrer">
              <img src={mindera} alt="Mindera" className={`${styles.timelineIcon} ${styles.minderaIcon}`} />
            </a>
          }
        >
          <h3 className="vertical-timeline-element-title">{t("internTitle")}</h3>
          <h4 className="vertical-timeline-element-subtitle">{t("internOrg")}</h4>
          <p>{t("internText")}</p>
        </VerticalTimelineElement>
      </VerticalTimeline>
    </div>
  );
};
