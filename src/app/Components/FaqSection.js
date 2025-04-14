"use client";

import { useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";

export default function FAQ({ faqQus, faqAns }) {
  const [expanded, setExpanded] = useState(null);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : null);
  };

  const getIcon = (panel) => (
    <span className="text-2xl font-bold">{expanded === panel ? "−" : "+"}</span>
  );

  return (
    <>
      <Accordion
        className="faq_qustion"
        expanded={expanded === "panel1"}
        onChange={handleChange("panel1")}
      >
        <AccordionSummary
          expandIcon={getIcon("panel1")}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography component="span" className="font-medium">
            <strong>{faqQus}</strong>
          </Typography>
        </AccordionSummary>
        <AccordionDetails>{faqAns}</AccordionDetails>
      </Accordion>
    </>
  );
}
