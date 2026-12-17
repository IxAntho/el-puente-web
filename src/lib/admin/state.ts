export type AdminActionState = { error?: string };
export type AdminAction = (previous: AdminActionState, form: FormData) => Promise<AdminActionState>;
