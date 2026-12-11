import { Icon } from "@/components/Icon";
import { COMPANY, COMPANY_ADDRESS } from "@/lib/site";

/** 公司聯絡資訊清單（頁尾、首頁、聯絡頁共用，確保完全一致） */
export function ContactList({ className = "contact-list" }: { className?: string }) {
  const tel = `tel:${COMPANY.phoneIntl.replace(/-/g, "")}`;
  return (
    <ul className={className}>
      <li>
        <Icon name="pin" />
        <span>
          <span className="label">地址</span>
          {COMPANY_ADDRESS}
        </span>
      </li>
      <li>
        <Icon name="phone" />
        <span>
          <span className="label">電話</span>
          <a href={tel}>{COMPANY.phone}</a>
        </span>
      </li>
      <li>
        <Icon name="mail" />
        <span>
          <span className="label">信箱</span>
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </span>
      </li>
      <li>
        <Icon name="clock" />
        <span>
          <span className="label">服務時間</span>
          {COMPANY.hours}
        </span>
      </li>
      <li>
        <Icon name="facebook" />
        <span>
          <span className="label">Facebook</span>
          <a href={COMPANY.facebook} target="_blank" rel="noopener">
            {COMPANY.facebookLabel}
            <span className="screen-reader-text">（另開新分頁）</span>
          </a>
        </span>
      </li>
    </ul>
  );
}
