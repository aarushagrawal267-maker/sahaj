/**
 * Founders and team.
 *
 * Intentionally empty: add real people here when ready. The About page hides
 * the team section while this list is empty, so nothing invented is shown.
 *
 * Example entry:
 * {
 *   name: "Full Name",
 *   role: "Co-founder, Design",
 *   bio: "One or two sentences in their own words.",
 *   photo: "/images/team/full-name.jpg", // optional, place in /public/images/team
 *   link: "https://www.linkedin.com/in/…", // optional
 * }
 */

export type TeamMember = {
  name: string;
  role: string;
  bio?: string;
  photo?: string;
  link?: string;
};

export const team: TeamMember[] = [];
