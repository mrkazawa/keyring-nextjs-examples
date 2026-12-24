import { currentUser } from '../auth';
import { SignInButton } from './sign-in-button';

export default async function Home() {
  if (!(await currentUser())) return <SignInButton />;
  return (
    <>
      <a href="/me">Me</a>
      <form method="post" action="/sign-out"><button>Sign out</button></form>
    </>
  );
}
