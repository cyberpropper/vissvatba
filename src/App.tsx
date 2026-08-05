import { useEffect } from "react";
import { Home } from "./Home";
import { RomanticEditorial } from "./variants/RomanticEditorial";
import { CinematicWedding } from "./variants/CinematicWedding";
import { InteractiveLoveStory } from "./variants/InteractiveLoveStory";
import { BudgetInvitation } from "./variants/BudgetInvitation";
import { CoupleShowcase } from "./variants/CoupleShowcase";
import { coupleProjects } from "./data/coupleProjects";
import { wedding } from "./data/wedding";

const routes: Record<string, { title: string; component: () => React.JSX.Element }> = {
  "/": { title: "После «да» — свадебные сайты-приглашения", component: Home },
  "/budget-template": { title: "Шаблонное приглашение — Полина & Александр", component: BudgetInvitation },
  "/variant-1": { title: `Romantic Editorial — ${wedding.couple.groom} & ${wedding.couple.bride}`, component: RomanticEditorial },
  "/variant-2": { title: `Cinematic Wedding — ${wedding.couple.groom} & ${wedding.couple.bride}`, component: CinematicWedding },
  "/variant-3": { title: `Interactive Love Story — ${wedding.couple.groom} & ${wedding.couple.bride}`, component: InteractiveLoveStory },
  ...Object.fromEntries(
    coupleProjects.map((project) => [
      `/portfolio/${project.slug}`,
      {
        title: `${project.names} — ${project.concept}`,
        component: () => <CoupleShowcase project={project} />
      }
    ])
  )
};

function NotFound() {
  return (
    <main className="not-found">
      <span>404</span>
      <h1>Эта страница потерялась по дороге на свадьбу</h1>
      <p>Вернитесь в портфолио — там собраны готовый шаблон и индивидуальные проекты.</p>
      <a href="/">На главную</a>
    </main>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const route = routes[path];

  useEffect(() => {
    document.title = route?.title ?? "Страница не найдена — После «да»";
    window.scrollTo(0, 0);
  }, [route]);

  const Page = route?.component;
  return Page ? <Page /> : <NotFound />;
}
