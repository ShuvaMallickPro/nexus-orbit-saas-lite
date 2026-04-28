import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { SectionHeader } from "@/components/section-headers";

interface FAQItem {
  question: string;
  answer: string | React.ReactNode;
}

const faqs: FAQItem[] = [
  {
    question: "Is this a Lite/Public Preview version?",
    answer: (
      <Box color="text.secondary">
        <Typography variant="body1" color="text.secondary">
          Yes. You’re viewing the Lite/Public Preview. Some modules are intentionally locked for
          lead generation and to keep this demo simple to run.
        </Typography>

        <ul>
          <li>In Lite: demo auth + mock data (no database required)</li>
          <li>Pro unlocks: database (Prisma), real auth, billing, webhooks, and more</li>
        </ul>
      </Box>
    )
  },
  {
    question: "Do I get updates?",
    answer: (
      <Typography variant="body1" color="text.secondary">
        Yes, you get updates for the core dependencies and the project structure.
      </Typography>
    )
  },
  {
    question: "What do I get in the Full Boilerplate?",
    answer: (
      <Typography variant="body1" color="text.secondary">
        The Full Boilerplate includes production-ready modules like database integration, real
        authentication, billing, and storage—plus the full set of UI blocks and patterns used to
        build a SaaS faster.
      </Typography>
    )
  },
  {
    question: "Is there a refund policy?",
    answer: (
      <Typography variant="body1" color="text.secondary">
        NexusOrbit is a digital product. All sales are final and non-refundable. Once you receive
        access to the NexusOrbit codebase, it is yours to keep permanently.
      </Typography>
    )
  },
  {
    question: "What support and assistance do I receive?",
    answer: (
      <Typography variant="body1" color="text.secondary">
        NexusOrbit provides clear, comprehensive documentation and responsive email support to
        assist you with setup, understanding the codebase, and resolving any NexusOrbit-related
        questions or issues.
      </Typography>
    )
  }
];

export function FAQ() {
  return (
    <SectionHeader id="faq">
      <SectionHeader.HeaderContent>
        <SectionHeader.Heading>Frequently asked questions</SectionHeader.Heading>
        <SectionHeader.Text>
          Have questions? We've got answers. Find information about features, licensing, support,
          and more.
        </SectionHeader.Text>
      </SectionHeader.HeaderContent>

      <SectionHeader.Content sx={{ maxWidth: "md", mx: "auto" }}>
        {faqs.map((faq, index) => (
          <Accordion key={index} disableGutters elevation={0} variant="outlined">
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: "text.secondary" }} />}
              aria-controls={`panel${index}-content`}
              id={`panel${index}-header`}
            >
              <Typography sx={{ fontSize: "1rem", fontWeight: 600 }}>{faq.question}</Typography>
            </AccordionSummary>

            <AccordionDetails>{faq.answer}</AccordionDetails>
          </Accordion>
        ))}
      </SectionHeader.Content>
    </SectionHeader>
  );
}
