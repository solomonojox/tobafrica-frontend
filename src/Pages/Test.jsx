import { useGetEventsQuery } from "../Services/API/api";
import SkeletonLoader from "../Ui/SkeletonLoader";

const Test = () => {
    const { data: events, error, isLoading, isFetching } = useGetEventsQuery(undefined, { skip: false });
    console.log(events)
    // const allEvents = events.events

    if (isLoading || isFetching) return <p>Loading events...</p>;
    if (error) return <p>Error loading users!</p>;
    if (!events) return <p>Error loading users!</p>;

    return (
        <div>
            <h2 className="text-xl font-bold mb-4">User List</h2>
            <ul className="border p-4 rounded-md shadow-md">
                {events.events?.map((event) => (
                    <li key={event.eventId} className="p-2 border-b last:border-0">
                        <strong>{event.title}</strong> - {event.description}
                    </li>
                ))}
            </ul>

            <SkeletonLoader/>
        </div>
    );
};

export default Test;
