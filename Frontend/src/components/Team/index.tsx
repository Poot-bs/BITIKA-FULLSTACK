import { TeamType } from "@/types/team";
"use client";

import SectionTitle from "../Common/SectionTitle";
import SingleTeam from "./SingleTeam";
import { useTranslation } from "@/i18n/TranslationProvider";

const teamData: TeamType[] = [
  {
    id: 1,
    name: "WALID EL BASSOURI",
    designation: "Full Stack Development Lead & Co-founder",
    image: "",
    facebookLink: "/#",
    twitterLink: "/#",
    instagramLink: "/#",
  },
  {
    id: 2,
    name: "Full Stack Developer & Co-founder",
    designation: "Full Stack Development Lead",
    image: "",
    facebookLink: "/#",
    twitterLink: "/#",
    instagramLink: "/#",
  },
  {
    id: 3,
    name: "Graphic Designer & Co-founder",
    designation: "Creative Design Lead",
    image: "",
    facebookLink: "/#",
    twitterLink: "/#",
    instagramLink: "/#",
  },
  {
    id: 4,
    name: "Administration Lead",
    designation: "Administrative Operations Manager",
    image: "",
    facebookLink: "/#",
    twitterLink: "/#",
    instagramLink: "/#",
  },
  {
    id: 5,
    name: "Marketing Lead",
    designation: "Marketing & Communications Manager",
    image: "",
    facebookLink: "/#",
    twitterLink: "/#",
    instagramLink: "/#",
  },
];

const Team = () => {
  const { t } = useTranslation();

  return (
    <section
      id="team"
      className="overflow-hidden bg-gray-1 pb-12 pt-20 dark:bg-dark-2 lg:pb-[90px] lg:pt-[120px]"
    >
      <div className="container">
        <div className="mb-[60px]">
          <SectionTitle
            subtitle={t("team.subtitle", "Our Team")}
            title={t("team.title", "Meet Our Expert Team")}
            paragraph={t(
              "team.paragraph",
              "Our dedicated team of 5 professionals brings together diverse expertise in full-stack development, graphic design, administration, and marketing. We work collaboratively to deliver exceptional digital solutions tailored to your needs.",
            )}
            width="640px"
            center
          />
        </div>

        <div className="-mx-4 flex flex-wrap justify-center">
          {teamData.map((team, i) => {
            const name = t(`team.items.${team.id}.name`, team.name);
            const designation = t(
              `team.items.${team.id}.designation`,
              team.designation,
            );
            return <SingleTeam key={i} team={{ ...team, name, designation }} />;
          })}
        </div>
      </div>
    </section>
  );
};

export default Team;
