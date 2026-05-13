export default function SignInForm() {
  return (
    <div className="border rounded-md border-red-500 flex flex-col bg-amber-100 items-center justify-center ">
      <h1 className="text-red-500 pt-6 font-bold">Sign In</h1>
      <form className="flex flex-col gap-3 p-6 justify-between">
        
        <input className="border p-2 text-black bg-white" placeholder="Email" />
        <input className="border p-2 text-black bg-white" placeholder="Password" type="password" />
        <button className="bg-black text-white p-2 rounded">Sign In</button>
        
      </form>
    </div>
  );
}