import { readFile } from "node:fs/promises";

const imagePathMap: Record<string, string> = {
  a: "C:/Users/404ba/.cursor/projects/C-Users-404ba-AppData-Local-Temp-c76f4bc4-bf4e-48a2-8a6a-33a235b854bb/assets/c__Users_404ba_AppData_Roaming_Cursor_User_workspaceStorage_1774283896864_images_IMG_0327-d5b0ec7a-50d0-4e5e-aa51-a2d1f3c4fb66.png",
  b: "C:/Users/404ba/.cursor/projects/C-Users-404ba-AppData-Local-Temp-c76f4bc4-bf4e-48a2-8a6a-33a235b854bb/assets/c__Users_404ba_AppData_Roaming_Cursor_User_workspaceStorage_1774283896864_images_IMG_0328-b4ffe6dd-ecda-4a3c-9c69-97f5d30794b2.png",
  c: "C:/Users/404ba/.cursor/projects/C-Users-404ba-AppData-Local-Temp-c76f4bc4-bf4e-48a2-8a6a-33a235b854bb/assets/c__Users_404ba_AppData_Roaming_Cursor_User_workspaceStorage_1774283896864_images_IMG_0329-cd4a0511-27c2-45e5-8043-c9bf8b3247b5.png"
};

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const key = searchParams.get("img") ?? "a";
    const localImagePath = imagePathMap[key] ?? imagePathMap.a;
    const imageBuffer = await readFile(localImagePath);
    return new Response(imageBuffer, {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "no-store"
      }
    });
  } catch {
    return new Response("Contact image not found.", { status: 404 });
  }
}

