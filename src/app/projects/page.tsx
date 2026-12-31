import type { Metadata } from 'next';
import ProjectsPage from '@/components/projects/ProjectsPage';

export const metadata: Metadata = {
  title: 'Projects — ezratic',
  description:
    'Selected work by ezratic: CAD/CAM management, production floor automation, attendance and payroll, export reporting, accounts automation and more.',
};

export default function Page() {
  return <ProjectsPage />;
}
