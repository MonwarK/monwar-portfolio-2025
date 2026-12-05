import { Github, Linkedin, Mail } from "lucide-react";

import type { SocialLink } from "@/types/SocialLink";

export const socialIcons: SocialLink[] = [
  {
    name: "GitHub",
    icon: Github,
    link: "https://github.com/MonwarK",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    link: "https://www.linkedin.com/in/monwar-khan/",
  },
  {
    name: "Email",
    icon: Mail,
    link: "mailto:monwar259@gmail.com",
  },
];
