import { redirect } from 'next/navigation';
import { currentUser } from '../../auth';

export default async function Me() {
  const user = await currentUser();
  // Start every page that needs someone signed in like this.
  if (!user) redirect('/');
  return <pre>{JSON.stringify(user)}</pre>;
}
