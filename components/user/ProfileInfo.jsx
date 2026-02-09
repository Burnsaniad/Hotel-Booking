import { auth } from "@/auth";
import Image from "next/image";

const ProfileInfo = async () => {
  const session = await auth();
  return (
    <div className="bg-white rounded-2xl shadow p-6 flex flex-col md:flex-row items-center gap-6">
      {/* Avatar */}
      <div className="relative">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 p-[3px]">
          <div className="w-full h-full rounded-full bg-indigo-600 grid place-items-center text-2xl font-bold text-white">
            {session?.user?.image ? (
              <Image
                src={session?.user?.image}
                alt={session?.user?.name}
                width={80}
                height={80}
                className="rounded-full"
              />
            ) : (
              session?.user?.name?.charAt(0).toUpperCase()
            )}
          </div>
        </div>

        <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 ring-2 ring-white" />
      </div>

      {/* Info */}
      <div className="flex-1 text-center md:text-left">
        <h3 className="text-xl font-bold">{session?.user?.name}</h3>
        <p className="text-gray-500 text-sm">{session?.user?.email}</p>
        <span className="inline-block mt-2 px-3 py-1 text-xs rounded-full bg-indigo-100 text-indigo-600">
          Premium User
        </span>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition">
          Edit
        </button>

        <button className="px-4 py-2 rounded-lg border hover:bg-gray-100 transition">
          Settings
        </button>
      </div>
    </div>
  );
};

export default ProfileInfo;
