'use client';

import { useState, useEffect } from 'react';
import { Award, Download, Share2, Calendar, ExternalLink, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Certificate {
  id: string;
  certificateId: string;
  issuedAt: string;
  user: {
    id: string;
    name: string;
    email: string;
    avatar: string | null;
  };
  course: {
    id: string;
    title: string;
    instructor: string | null;
    category: string;
    image: string | null;
  };
}

export function CertificatesPage() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const response = await fetch('/api/certificates');
        const data = await response.json();
        setCertificates(data.certificates || []);
      } catch (error) {
        console.error('Failed to fetch certificates:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCertificates();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-64 bg-card rounded-2xl animate-pulse border border-border" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Award className="w-7 h-7 text-orange-500" />
          Certificates
        </h1>
        <p className="text-muted-foreground mt-1">Your earned certificates and achievements</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-card rounded-2xl p-4 border border-border">
          <p className="text-3xl font-bold text-foreground">{certificates.length}</p>
          <p className="text-sm text-muted-foreground">Total Certificates</p>
        </div>
        <div className="bg-card rounded-2xl p-4 border border-border">
          <p className="text-3xl font-bold text-foreground">
            {new Set(certificates.map(c => c.course.category)).size}
          </p>
          <p className="text-sm text-muted-foreground">Categories</p>
        </div>
        <div className="bg-card rounded-2xl p-4 border border-border">
          <p className="text-3xl font-bold text-foreground">
            {certificates.filter(c => new Date(c.issuedAt) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length}
          </p>
          <p className="text-sm text-muted-foreground">This Month</p>
        </div>
        <div className="bg-card rounded-2xl p-4 border border-border">
          <p className="text-3xl font-bold text-foreground">100%</p>
          <p className="text-sm text-muted-foreground">Verified</p>
        </div>
      </div>

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certificates.map((cert, index) => (
          <div
            key={cert.id}
            className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300 group"
          >
            {/* Certificate Preview */}
            <div className="relative aspect-[16/9] bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-500 p-6 flex flex-col justify-between">
              {/* Pattern Overlay */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }} />
              </div>

              {/* Badge */}
              <div className="flex justify-between items-start relative">
                <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm">
                  <Award className="w-3 h-3 mr-1" />
                  Certificate of Completion
                </Badge>
                <Badge variant="secondary" className="bg-white/90 text-gray-900">
                  {cert.course.category}
                </Badge>
              </div>

              {/* Course Title */}
              <div className="relative">
                <h3 className="text-white text-xl font-bold line-clamp-2">{cert.course.title}</h3>
                <p className="text-white/80 text-sm mt-1">by {cert.course.instructor || 'Instructor'}</p>
              </div>

              {/* Decorative Seal */}
              <div className="absolute bottom-4 right-4 w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Award className="w-8 h-8 text-white" />
              </div>
            </div>

            {/* Certificate Info */}
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  {formatDate(cert.issuedAt)}
                </div>
                <Badge variant="outline" className="text-xs font-mono">
                  #{cert.certificateId}
                </Badge>
              </div>

              <div className="flex items-center gap-2">
                <Button className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline" size="icon">
                  <Share2 className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {certificates.length === 0 && (
        <div className="bg-card rounded-2xl p-12 border border-border text-center">
          <Award className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No certificates yet</h3>
          <p className="text-muted-foreground mb-4">Complete a course to earn your first certificate!</p>
          <Button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600">
            <BookOpen className="w-4 h-4 mr-2" />
            Browse Courses
          </Button>
        </div>
      )}
    </div>
  );
}
