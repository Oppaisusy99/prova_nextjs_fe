export default function RegisterForm() {
  return (
    <div className="border rounded-md border-red-500 flex flex-col items-center justify-center ">
      <h1 className="text-red-500 pt-6 font-bold">Register</h1>
      <form className="flex flex-col gap-3 p-6 justify-between">

        <input className="border p-2 text-black" placeholder="Username" />
        <input className="border p-2 text-black" placeholder="Email" />
        <input className="border p-2 text-black" placeholder="Password" type="password" />
        <input className="border p-2 text-black" placeholder="Confirm Password" type="password" />
        <button className="bg-black text-white p-2 rounded">Register</button>
        
      </form>
    </div>
  );
}