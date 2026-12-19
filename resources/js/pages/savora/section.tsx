import { Head } from '@inertiajs/react';

type Props = {
    title: string;
};

export default function SavoraSection({ title }: Props) {
    return (
        <>
            <Head title={title} />
            <div className="p-6">
                <h1 className="text-2xl font-semibold">{title}</h1>
            </div>
        </>
    );
}

SavoraSection.layout = {
    breadcrumbs: [],
};
