// FAQ.jsx
"use client";

import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";

export default function FAQ({ faqQus, faqAns, panelId, expanded, setExpanded }) {
  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : null);
  };

  const getIcon = (panel) => (
    <span className="text-2xl font-bold">{expanded === panel ? "−" : "+"}</span>
  );

  return (
    <Accordion
      className="faq_qustion"
      expanded={expanded === panelId}
      onChange={handleChange(panelId)}
    >
      <AccordionSummary
        expandIcon={getIcon(panelId)}
        aria-controls={`${panelId}-content`}
        id={`${panelId}-header`}
      >
        <Typography component="span" className="font-medium">
          <strong>{faqQus}</strong>
        </Typography>
      </AccordionSummary>
      <AccordionDetails>{faqAns}</AccordionDetails>
    </Accordion>
  );
}
