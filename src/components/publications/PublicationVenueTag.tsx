export default function PublicationVenueTag({ label }: { label?: string }) {
    if (!label) return null;

    return (
        <span className="mr-2 inline-flex items-center rounded-full bg-accent/10 px-2.5 py-1 align-middle font-mono text-[11px] font-medium leading-none text-accent">
            {label}
        </span>
    );
}
