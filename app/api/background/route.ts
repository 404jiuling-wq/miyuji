import { readFile } from "node:fs/promises";

const localImagePath =
  "C:/Users/404ba/.cursor/projects/C-Users-404ba-AppData-Local-Temp-c190d189-50f5-4a77-bae4-31686caa9594/assets/c__Users_404ba_AppData_Roaming_Cursor_User_workspaceStorage_1774283896864_images_ComfyUI_00215_-71bdbca1-f610-4e96-b5d5-e41990715e63.png";

export async function GET() {
  try {
    const imageBuffer = await readFile(localImagePath);

    return new Response(imageBuffer, {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=3600"
      }
    });
  } catch {
    return new Response("Background image not found.", { status: 404 });
  }
}
