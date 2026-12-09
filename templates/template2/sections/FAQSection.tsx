import React, { useState } from 'react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { FAQItem } from '../components/FAQItem';
import { FORMAFLOW_FAQS } from '../data/formaflowData';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-white/10 bg-[#17191F] py-20 sm:py-28"
    >
      <ResponsiveContainer>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="FREQUENT QUESTIONS"
              title="Clear answers before you start."
              subtitle="Everything product and operations leads typically ask while evaluating FormaFlow."
            />
          </div>

          <div className="border-t border-white/10 lg:col-span-7">
            {FORMAFLOW_FAQS.map((item, idx) => (
              <FAQItem
                key={item.question}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === idx}
                onToggle={() =>
                  setOpenIndex((prev) => (prev === idx ? null : idx))
                }
              />
            ))}
          </div>
        </div>
      </ResponsiveContainer>
    </section>
  );
};
