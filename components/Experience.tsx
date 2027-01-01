import React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { Accordion, AccordionContent, AccordionItem } from "@/components/ui/accordion"
import { motion } from "framer-motion"
import { useState } from "react"
import Image from "next/image"
import { Link as LinkIcon } from "lucide-react"
import { experienceData, type BioSegment } from "@/lib/data"

const linkClass =
  "border-b border-dotted border-gray-400 hover:text-white hover:border-white hover:border-solid cursor-pointer transition-colors duration-200"

function renderDescriptionSegment(segment: BioSegment, index: number) {
  if (typeof segment === "string") return <React.Fragment key={index}>{segment}</React.Fragment>

  return (
    <a
      key={index}
      href={segment.href}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
      aria-label={segment.text}
    >
      {segment.iconOnly ? <LinkIcon aria-hidden="true" className="inline-block size-3.5" /> : segment.text}
    </a>
  )
}

export default function Experience() {
  const [openItem, setOpenItem] = useState<string | undefined>(undefined)

  return (
    <section className="mb-16">
      <h2 className="text-2xl font-normal mb-4 font-garnett">Work</h2>

      <Accordion 
        type="single" 
        collapsible 
        className="space-y-0"
        value={openItem}
        onValueChange={setOpenItem}
      >
        {experienceData.map((experience, index) => {
          return (
            <React.Fragment key={experience.id}>
            <motion.div
              className="relative py-2 transition-all duration-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: "easeOut", delay: index * 0.05 }}
            >
              
            
            <AccordionItem value={experience.id} className={`transition-all duration-200 py-2`}>
              <AccordionPrimitive.Header className="flex items-center justify-between w-full">
                <span className="flex items-center gap-4 min-w-0">
                  <span className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0">
                    <Image src={experience.logo} width={48} height={48} alt={`${experience.company} logo`} className="rounded-none" />
                  </span>
                  <AccordionPrimitive.Trigger className="group/company cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50">
                    <span className="block text-lg font-normal text-white font-garnett group-hover/company:underline">{experience.company}</span>
                    <span className="block text-gray-400 group-hover/company:underline">{experience.position}</span>
                  </AccordionPrimitive.Trigger>
                </span>
                <span className="text-gray-400 text-sm shrink-0 pl-4">{experience.period}</span>
              </AccordionPrimitive.Header>
              <AccordionContent className="px-0 pt-6 pb-0 relative z-10">
                <p className="text-gray-300 text-[15px]">
                  {typeof experience.description === "string"
                    ? experience.description
                    : experience.description.map(renderDescriptionSegment)}
                </p>
              </AccordionContent>
            </AccordionItem>
            </motion.div>
            {/* Dotted separator */}
            {index < experienceData.length - 1 && (
              <div className="flex justify-center my-0">
                <div className="w-full max-w-2xl h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />
              </div>
            )}
          </React.Fragment>
          )
        })}
      </Accordion>
    </section>
  )
}
