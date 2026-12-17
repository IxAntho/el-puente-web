import type { AdminEntry, AuditEntry, ContentInput, PublicEntry } from "../cms/contracts";

type ReadTable<Row> = { Row: Row; Insert: never; Update: never; Relationships: [] };

export type Database = {
  public: {
    Tables: {
      cms_entries: ReadTable<AdminEntry>;
      cms_published: ReadTable<PublicEntry>;
      cms_audit: ReadTable<AuditEntry & { actor_id: string }>;
    };
    Views: Record<never, never>;
    Functions: {
      cms_is_administrator: { Args: Record<never, never>; Returns: boolean };
      cms_approved_factor: { Args: Record<never, never>; Returns: string | null };
      cms_admin_session: { Args: { renew: boolean }; Returns: boolean };
      cms_close_admin_session: { Args: Record<never, never>; Returns: undefined };
      cms_take_rate_limit: {
        Args: { operation: "quote" | "login" | "mfa"; identity_digest: string | null };
        Returns: number;
      };
      cms_save_content: {
        Args: { entry_id: string | null; expected_revision: number | null; content: ContentInput };
        Returns: string;
      };
      cms_set_publication: {
        Args: { entry_id: string; expected_revision: number; operation: "publish" | "archive" };
        Returns: undefined;
      };
    };
    Enums: Record<never, never>;
    CompositeTypes: Record<never, never>;
  };
};
