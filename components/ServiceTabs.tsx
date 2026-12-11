import Link from "next/link";
import { SERVICES, serviceUrl } from "@/lib/site";

/** 三個服務子頁面的快速切換列（分頁樣式）；current = 目前所在的服務 id */
export function ServiceTabs({ current }: { current?: string }) {
  return (
    <nav className="service-tabs" aria-label="服務項目分頁">
      <ul>
        {SERVICES.map((svc, i) => {
          const active = svc.id === current;
          return (
            <li key={svc.id}>
              <Link
                href={serviceUrl(svc.id)}
                className={`service-tabs__link${active ? " is-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                <span className="service-tabs__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{svc.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
