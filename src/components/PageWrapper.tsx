import React from "react";

export default function PageWrapper({ 
  title, 
  children 
}: { 
  title: string; 
  children?: React.ReactNode 
}) {
  return (
    <section className="container mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-8">{title}</h1>
      {children && <div className="text-gray-600 max-w-4xl leading-8">{children}</div>}
    </section>
  );
}
