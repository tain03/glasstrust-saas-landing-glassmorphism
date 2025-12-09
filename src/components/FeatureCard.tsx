import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
interface FeatureCardProps {
  icon: React.ReactElement;
  title: string;
  description: string;
  className?: string;
}
export function FeatureCard({ icon, title, description, className }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5 }}
      className="h-full"
    >
      <Card className={cn("glass-card h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-glow focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2 focus-within:ring-offset-background", className)}>
        <CardHeader className="flex flex-row items-center gap-4 pb-4">
          <div className="p-3 rounded-full bg-primary/10 text-primary">
            {React.cloneElement(icon, { className: "w-6 h-6" })}
          </div>
          <CardTitle className="text-lg font-semibold">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}