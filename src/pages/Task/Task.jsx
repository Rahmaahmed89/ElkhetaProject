export default function Task() {
  return (
    <div className="flex w-full items-center justify-between border-b border-gray-300 pb-3 mb-4">


      <div>
        <p className="text-base font-semibold text-gray-800">
          Task Management
        </p>

        <p className="text-[15px] text-muted-foreground">
          Manage and monitor delegated team operations
        </p>
      </div>

     <button className="mr-4 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700">
  + Assign New Task
</button>
    </div>
  );
}