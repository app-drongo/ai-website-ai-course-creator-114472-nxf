'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Brain, Zap, Users, BarChart3, Shield, Sparkles } from 'lucide-react';

const DEFAULT_FEATURES = {
  sectionTitle: 'Everything You Need to Create Outstanding Courses',
  sectionSubtitle: 'Powerful AI-driven tools designed for modern course creators',
  features: [
    {
      icon: 'Brain',
      title: 'AI Course Generation',
      description:
        'Transform your ideas into comprehensive courses with our advanced AI that creates structured content, quizzes, and assessments automatically.',
      badge: 'Core Feature',
    },
    {
      icon: 'Zap',
      title: 'Instant Content Creation',
      description:
        'Generate engaging lessons, interactive exercises, and multimedia content in seconds. No more hours spent on course planning and material creation.',
      badge: 'Time Saver',
    },
    {
      icon: 'Users',
      title: 'Student Analytics',
      description:
        'Track learner progress, identify knowledge gaps, and optimize your courses with detailed analytics and AI-powered insights.',
      badge: 'Analytics',
    },
    {
      icon: 'BarChart3',
      title: 'Performance Tracking',
      description:
        'Monitor course effectiveness with real-time metrics, completion rates, and engagement scores to continuously improve learning outcomes.',
      badge: 'Insights',
    },
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'Bank-level security with encrypted content, secure user authentication, and compliance with educational data protection standards.',
      badge: 'Security',
    },
    {
      icon: 'Sparkles',
      title: 'Smart Personalization',
      description:
        'AI adapts course content to individual learning styles and paces, creating personalized learning paths for maximum retention.',
      badge: 'AI Powered',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };

  const getIcon = (iconName: string) => {
    const iconMap = {
      Brain,
      Zap,
      Users,
      BarChart3,
      Shield,
      Sparkles,
    };
    const IconComponent = iconMap[iconName as keyof typeof iconMap] || Brain;
    return <IconComponent className="h-8 w-8" />;
  };

  const getBadgeVariant = (badge: string) => {
    const variants = {
      'Core Feature': 'default',
      'Time Saver': 'secondary',
      Analytics: 'outline',
      Insights: 'secondary',
      Security: 'outline',
      'AI Powered': 'default',
    };
    return variants[badge as keyof typeof variants] || 'default';
  };

  return (
    <section id="features" className="bg-background text-foreground py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-8">
                {/* Icon and Badge */}
                <div className="flex items-start justify-between mb-6">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge variant={getBadgeVariant(feature.badge) as any} className="text-xs">
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-muted/50 text-muted-foreground rounded-2xl p-8 max-w-2xl mx-auto">
            <p className="text-lg font-medium mb-2">Ready to revolutionize your course creation?</p>
            <p className="text-sm opacity-80">
              Join thousands of educators already using AI to create better learning experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
