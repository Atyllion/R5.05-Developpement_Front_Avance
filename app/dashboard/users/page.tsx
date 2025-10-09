import { fetchUsers } from '@/app/lib/data';
import UsersTable from './users-table';
import { lusitana } from '@/app/ui/fonts';

export default async function UsersPage() {
		const usersRaw = await fetchUsers();
		const users = usersRaw.map((u: any) => ({ id: String(u.id), name: u.name, email: u.email }));

	return (
		<div className="w-full">
			<div className="flex items-center justify-between">
				<h1 className={`${lusitana.className} text-2xl`}>Users</h1>
			</div>

			<div className="mt-4">
				{/* Pass initial users to client component for dynamic interactions */}
				<UsersTable initialUsers={users} />
			</div>
		</div>
	);
}
