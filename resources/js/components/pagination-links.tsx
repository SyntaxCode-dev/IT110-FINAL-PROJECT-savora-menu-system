import { Link } from '@inertiajs/react';

export type PaginationLink = {
    active: boolean;
    label: string;
    url: string | null;
};

export default function PaginationLinks({
    links,
}: {
    links: PaginationLink[];
}) {
    if (links.length < 2) {
        return null;
    }

    return (
        <nav
            className="flex flex-wrap justify-center gap-2"
            aria-label="Pagination"
        >
            {links.map((link, index) => {
                const label = link.label.includes('Previous')
                    ? 'Previous'
                    : link.label.includes('Next')
                      ? 'Next'
                      : link.label;
                const className = `inline-flex min-w-9 items-center justify-center rounded-md border px-3 py-2 text-sm transition ${
                    link.active
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-background text-foreground hover:bg-muted'
                } ${link.url === null ? 'pointer-events-none opacity-50' : ''}`;

                return link.url === null ? (
                    <span
                        key={`${label}-${index}`}
                        className={className}
                        aria-disabled="true"
                    >
                        {label}
                    </span>
                ) : (
                    <Link
                        key={`${label}-${index}`}
                        href={link.url}
                        className={className}
                        aria-current={link.active ? 'page' : undefined}
                        preserveScroll
                    >
                        {label}
                    </Link>
                );
            })}
        </nav>
    );
}
