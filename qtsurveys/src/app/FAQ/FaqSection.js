"use client";

import { useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionActions from "@mui/material/AccordionActions";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Button from "@mui/material/Button";


export default function FAQ() {
  const [expanded, setExpanded] = useState(null);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : null);
  };

  const getIcon = (panel) => (
    <span className="text-2xl font-bold">
      {expanded === panel ? "−" : "+"}
    </span>
  );

  return (
    <div className=" faq_sec">
    <div className="container mx-auto flex flex-col items-center py-8 px-4">
        
      <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>

      <Accordion className="faq_qustion" expanded={expanded === "panel1"} onChange={handleChange("panel1")}>
        <AccordionSummary
          expandIcon={getIcon("panel1")}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography component="span" className="font-medium"><strong>How do surveys work?</strong></Typography>
        </AccordionSummary>
        <AccordionDetails>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex.
        </AccordionDetails>
      </Accordion>

      <Accordion className="faq_qustion" expanded={expanded === "panel2"} onChange={handleChange("panel2")}>
        <AccordionSummary
          expandIcon={getIcon("panel2")}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography component="span" className="font-medium"><strong>Missing Survey Points? Here's How to Contact Survey Providers and Get Help</strong></Typography>
        </AccordionSummary>
        <AccordionDetails>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex.
        </AccordionDetails>
      </Accordion>

      <Accordion className="faq_qustion" expanded={expanded === "panel3"} onChange={handleChange("panel3")}>
        <AccordionSummary
          expandIcon={getIcon("panel3")}
          aria-controls="panel3-content"
          id="panel3-header"
        >
          <Typography component="span" className="font-medium"><strong>How many points can you earn in 1 day?</strong></Typography>
        </AccordionSummary>
        <AccordionDetails>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex.
        </AccordionDetails>
      </Accordion>

      <Accordion className="faq_qustion" expanded={expanded === "panel4"} onChange={handleChange("panel4")}>
        <AccordionSummary
          expandIcon={getIcon("panel4")}
          aria-controls="panel4-content"
          id="panel4-header"
        >
          <Typography component="span" className="font-medium"><strong>How do I convert points into cash?</strong></Typography>
        </AccordionSummary>
        <AccordionDetails>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex.
        </AccordionDetails>
      </Accordion>

      <Accordion className="faq_qustion" expanded={expanded === "panel5"} onChange={handleChange("panel5")}>
        <AccordionSummary
          expandIcon={getIcon("panel5")}
          aria-controls="panel5-content"
          id="panel5-header"
        >
          <Typography component="span" className="font-medium"><strong>When will I receive my reward?</strong></Typography>
        </AccordionSummary>
        <AccordionDetails>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex.
        </AccordionDetails>
      </Accordion>

    

       </div>
    </div>
  );
}
