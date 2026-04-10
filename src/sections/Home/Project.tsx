import { data } from "@/data/data";
import ProjectList from "@/components/Projectlist/Projectlist";
import { useEffect, useState } from "react";
import axios from "axios";
import { SanityProject } from "@/types";

interface ProjectProps {
  ProjectAnimation?: unknown;
  triggerElement?: unknown;
}

export default function Project({ }: ProjectProps) {
  const [dataProject, setDataProject] = useState<SanityProject[]>([]);
  const [errorProject, setErrorProject] = useState<boolean>(false);
  const [loadingProject, setLoadingProject] = useState<boolean>(false);

  const fetchDataProject = async (): Promise<void> => {
    setLoadingProject(true);
    try {
      const res = await axios.get("/api/getproject");
      setDataProject(res.data);
      setErrorProject(false);
      setLoadingProject(false);
    } catch (err) {
      console.log(err);
      setLoadingProject(false);
      setErrorProject(true);
    }
  };

  useEffect(() => {
    fetchDataProject();
  }, []);

  return (
    <section id="projects" className="site-container py-10 border-t border-gray-100">
      <h2 className="text-[20px] font-bold text-gray-900 mb-5">{data.project.title}</h2>
      {errorProject && (
        <p className="text-sm text-gray-500">Couldn&apos;t load projects. Please try again later.</p>
      )}
      {loadingProject && (
        <p className="text-sm text-gray-400">Loading...</p>
      )}
      {!loadingProject && !errorProject && dataProject.length > 0 && (
        <ProjectList data_project={dataProject} />
      )}
    </section>
  );
}
