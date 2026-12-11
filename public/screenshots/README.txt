Put real screenshots of the Practice Up app here. The Home and Features pages pick them up automatically
(after a rebuild) and shows a placeholder until each file exists.

  front-desk-queue.png    Front desk: today's queue for each doctor
  doctor-workspace.png    Doctor's workspace: history, notes, assessment, follow-up
  dashboard.png           Clinic dashboard (shown on Home and Features)

Use 1600 x 1000 px (16:10) PNGs, captured at browser width ~1440 px.
Use made-up patient names only. Never real patient data.

dashboard.png is currently a mock built from scripts/screenshots/dashboard.html with sample
data. Re-render it with: node scripts/render-screenshots.mjs
Replacing it with a real screenshot is fine; delete the .html then so it isn't re-rendered over.
