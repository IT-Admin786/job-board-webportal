import { Button, Card, CardHeader, CardTitle } from "@/components/ui";
import { PATHS } from "@/lib/constants";
import { POPULAR_DESTINATIONS } from "@/lib/constants/not-found";
import Link from "next/link";
const NotFound = () => {
    return (
        <main className="flex flex-col items-center justify-center gap-10 text-center h-screen w-full px-4">
            <section className="flex flex-col gap-4 text-lg"
                aria-labelledby="not-found-heading"
            >
                <h1 id="not-found-heading">
                    <span className="text-8xl text-muted-foreground tracking-tight font-bold">404</span>
                    <span className="block font-normal mt-2">
                        We couldn&apos;t find that page
                    </span>
                </h1>
                <p>The page you&apos;re looking for may have been moved, renamed, or no longer exists.</p>
                <div className="space-x-4">
                    <Button variant="primary" size="md" href={PATHS.JOBS.LIST} >Search Jobs</Button>
                    <Button variant="ghost" size="md" href={PATHS.HOME} >Return Home</Button>
                </div>
            </section>
            <div className="h-px w-full bg-border max-w-content mx-auto" />

            <section className="flex flex-col gap-4 max-w-content mx-auto"
                aria-labelledby="popular-destinations-heading">
                <CardHeader className="text-left" id="popular-destinations-heading">
                    Popular Destinations
                </CardHeader>
                <ul role='list' className="grid grid-cols-1 md:grid-cols-4 gap-4 justify-center items-center text-left ">
                    {POPULAR_DESTINATIONS.map((destination) => (
                        <li key={destination.id}>
                            <Link href={destination.href} >
                                <Card className="space-y-2">
                                    <span className="block" aria-hidden="true">
                                        <destination.icon size={20} />
                                    </span>
                                    <CardTitle>{destination.title}</CardTitle>
                                    <p>{destination.description}</p>
                                </Card>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    )
}

export default NotFound
