import { useI18n } from "../i18n";
import {
  CalendarDays,
  Clock3,
  MapPin,
  AlignLeft,
  Users,
  Repeat2,
  ExternalLink,
  Shield,
  X,
  LockKeyhole,
  Copy,
  Check,
} from "lucide-react";
import { Dialog } from "./Dialog";
import { useState } from "react";
import { Temporal } from "temporal-polyfill";
import type { CalendarEvent } from "../../shared/types";
function formatWhen(
  event: CalendarEvent,
  timeZone: string,
  hour12: boolean,
  locale: string,
) {
  if (event.allDay) {
    const start = Temporal.PlainDate.from(event.start).toLocaleString(locale, {
      dateStyle: "full",
    });
    const last = Temporal.PlainDate.from(event.end).subtract({ days: 1 });
    return last.toString() === event.start
      ? start
      : `${start} – ${last.toLocaleString(locale, { dateStyle: "long" })}`;
  }
  const format = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
    hour12,
  });
  return `${format.format(new Date(event.start))} – ${format.format(new Date(event.end))}`;
}
export function EventDetails({
  event,
  timeZone,
  hour12,
  onClose,
  onUnlock,
  canUnlock,
  compact = false,
}: {
  event: CalendarEvent;
  timeZone: string;
  hour12: boolean;
  onClose: () => void;
  onUnlock: () => void;
  canUnlock: boolean;
  compact?: boolean;
}) {
  const { t, locale } = useI18n();
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const when = formatWhen(event, timeZone, hour12, locale);
  const title = event.redacted ? t("Busy") : event.title;
  async function copy() {
    try {
      await navigator.clipboard.writeText(
        `${title}\n${when}${!event.redacted && event.location ? `\n${event.location}` : ""}`,
      );
      setCopied(true);
      setCopyError("");
    } catch {
      setCopyError(
        "Copy is unavailable in this browser. Select the event text to copy it.",
      );
    }
  }
  const content = (
    <aside className="event-panel" aria-label={t("Event details")}>
      {!compact && (
        <div className="panel-top">
          <span className="text-label">{t("Event details")}</span>
          <button
            className="icon-button"
            aria-label={t("Close event details")}
            onClick={onClose}
          >
            <X size={19} />
          </button>
        </div>
      )}
      <div className="panel-title">
        <span className="event-rule" />
        <h2>{title}</h2>
      </div>
      <div className="detail-row">
        <CalendarDays size={18} />
        <div>
          <p>{when}</p>
          <span className="text-label">
            {event.allDay ? t("All day") : timeZone.replaceAll("_", " ")}
          </span>
        </div>
      </div>
      {event.redacted ? (
        <div className="privacy-note">
          <LockKeyhole size={19} />
          <p>{t("Time reserved. Other event information is private.")}</p>
          {canUnlock && (
            <button className="button quiet" onClick={onUnlock}>
              {t("View calendar details")}
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="detail-row">
            <Clock3 size={18} />
            <p>
              {event.availability === "free" ? t("Available") : t("Busy")}
              {event.status === "TENTATIVE" ? t(", tentative") : ""}
            </p>
          </div>
          {event.private && (
            <div className="detail-row">
              <Shield size={18} />
              <p>{t("Private event. Visible only to the owner.")}</p>
            </div>
          )}
          {event.location && (
            <div className="detail-row">
              <MapPin size={18} />
              <p>{event.location}</p>
            </div>
          )}
          {event.description && (
            <div className="detail-row">
              <AlignLeft size={18} />
              <p className="event-description">{event.description}</p>
            </div>
          )}
          {event.recurrence && (
            <div className="detail-row">
              <Repeat2 size={18} />
              <p>{event.recurrence}</p>
            </div>
          )}
          {(event.organizer || event.attendees.length > 0) && (
            <div className="detail-row">
              <Users size={18} />
              <div>
                {event.organizer && (
                  <>
                    <span className="text-label">{t("Organizer")}</span>
                    <p>{event.organizer}</p>
                  </>
                )}
                {event.attendees.length > 0 && (
                  <>
                    <span className="text-label">{t("Attendees")}</span>
                    <ul className="attendee-list">
                      {event.attendees.map((attendee, index) => (
                        <li key={index}>{attendee}</li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          )}
          {event.url && (
            <a
              className="button quiet full-width"
              href={event.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("Open event link")}
              <ExternalLink size={16} />
            </a>
          )}
        </>
      )}
      <button className="button quiet full-width" onClick={copy}>
        {copied ? <Check size={16} /> : <Copy size={16} />}
        {copied ? t("Copied event") : t("Copy event summary")}
      </button>
      {copyError && (
        <p className="form-message error" role="alert">
          {t(copyError)}
        </p>
      )}
    </aside>
  );
  return compact ? (
    <Dialog
      title={t("Event details")}
      className="event-details-dialog"
      closeLabel={t("Close event details")}
      onClose={onClose}
    >
      {content}
    </Dialog>
  ) : (
    content
  );
}
