-- =============================================
-- Supabase Schema & Seed Data for Signatures
-- =============================================

-- 1. Create the signatures table
CREATE TABLE IF NOT EXISTS signatures (
  id SERIAL PRIMARY KEY,
  tags TEXT[] NOT NULL DEFAULT '{}',
  content_en TEXT NOT NULL,
  content_de TEXT NOT NULL,
  content_ch TEXT NOT NULL,
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create an index on tags for faster filtering
CREATE INDEX IF NOT EXISTS idx_signatures_tags ON signatures USING GIN (tags);

-- 3. Create an index on active for faster filtering
CREATE INDEX IF NOT EXISTS idx_signatures_active ON signatures (active);

-- 4. Enable Row Level Security (optional but recommended)
ALTER TABLE signatures ENABLE ROW LEVEL SECURITY;

-- 5. Create a policy to allow public read access
CREATE POLICY "Allow public read access" ON signatures
  FOR SELECT USING (true);

-- =============================================
-- Insert all 50 signatures
-- =============================================

INSERT INTO signatures (id, tags, content_en, content_de, content_ch, active) VALUES
(1, ARRAY['monday', 'morning'], 'Sent before my brain officially clocked in.', 'Gesendet, bevor mein Gehirn offiziell eingecheckt hat.', 'Gschickt, bevor mis Hirni offiziell aagfange hät.', true),
(2, ARRAY['monday', 'survival'], 'Written in survival mode. Please lower expectations accordingly.', 'Verfasst im Überlebensmodus. Bitte Erwartungen entsprechend senken.', 'Gschribe im Überläbensmodus. Bitte Erwartige entsprechend aapasse.', true),
(3, ARRAY['monday', 'coffee'], 'Sent from a caffeine-deprived state.', 'Gesendet aus einem koffeinarmen Zustand.', 'Gschickt imene akute Koffein-Notstand.', true),
(4, ARRAY['monday', 'morning'], 'Composed with 12% battery and 3% enthusiasm.', 'Verfasst mit 12% Akku und 3% Enthusiasmus.', 'Gschribe mit 12% Batterie und 3% Motivation.', true),
(5, ARRAY['monday', 'errors'], 'Sent on a Monday. Grammatical errors are a feature, not a bug.', 'Montags versendet. Rechtschreibfehler sind gewollt, nicht Zufall.', 'Am Mäntig gschickt. Fähler sind Absicht, nöd Unfau.', true),
(6, ARRAY['midweek', 'meetings'], 'Still here. Still wondering why this wasn''t an email.', 'Immer noch hier. Frage mich immer noch, warum das kein E-Mail war.', 'Immer no da. Frag mi immer no, warum das keis Mail gsi isch.', true),
(7, ARRAY['midweek', 'meetings'], 'Sent between meetings that could have been Slack messages.', 'Gesendet zwischen Meetings, die Slack-Nachrichten hätten sein können.', 'Gschickt zwüsche Meetings, wo eigentlich Teams-Nachricht hätte chönne sii.', true),
(8, ARRAY['midweek', 'passive-aggressive'], 'As per my last email (but nicer this time).', 'Wie bereits erwähnt (aber diesmal freundlicher).', 'Wie scho gschribe (aber s''mal ono fründlich).', true),
(9, ARRAY['midweek', 'coffee'], 'Powered by spite and instant coffee.', 'Angetrieben von Trotz und Instantkaffee.', 'Atribe vo Sturheit und Nescafé.', true),
(10, ARRAY['midweek', 'burnout'], 'Sent from somewhere between optimism and burnout.', 'Gesendet irgendwo zwischen Optimismus und Burnout.', 'Gschickt irgendwo zwüsche Optimismus und totaler Erschöpfig.', true),
(11, ARRAY['friday', 'weekend'], 'Mentally already at the Apéro.', 'Mental bereits beim Apéro.', 'Im Chopf scho bim Apéro.', true),
(12, ARRAY['friday', 'weekend'], 'Out of office in spirit, technically still here.', 'Im Geiste schon weg, technisch noch hier.', 'Im Geist scho uf em Üetliberg, technisch no am Pult.', true),
(13, ARRAY['friday', 'weekend'], 'Sent with 98% weekend energy, 2% work capacity.', 'Gesendet mit 98% Wochenendenergie, 2% Arbeitskapazität.', 'Gschickt mit 98% Wuchenänd-Energie, 2% Schaffe-Kapazität.', true),
(14, ARRAY['friday', 'weekend'], 'Please don''t ask me to think hard. It''s Friday.', 'Bitte nichts Kompliziertes mehr. Es ist Freitag.', 'Bitte nüt Kompliziertes meh. Es isch Friitig.', true),
(15, ARRAY['friday', 'weekend'], 'Autoreply: Brain has left for the weekend. Body still pending.', 'Automatische Antwort: Gehirn ist bereits im Wochenende. Körper noch ausstehend.', 'Automaatischi Antwort: Hirni isch scho im Wuchenänd. Körper wartet no.', true),
(16, ARRAY['nudge', 'passive-aggressive'], 'Gently circling back on this. Like a polite vulture.', 'Komme höflich darauf zurück. Wie ein freundlicher Geier.', 'Chunne höflich druuf zrugg. Wie en fründliche Geier.', true),
(17, ARRAY['nudge', 'passive-aggressive'], 'Just following up, in case my last email got lost in the void.', 'Nur zur Erinnerung, falls meine letzte E-Mail im Nichts verschwunden ist.', 'Nume zur Erinnerig, falls mis letscht Mail im Nirvana verschbunde isch.', true),
(18, ARRAY['nudge', 'passive-aggressive'], 'Per my previous email (said with a smile, I promise).', 'Gemäss meiner vorherigen E-Mail (mit einem Lächeln, versprochen).', 'Wie i mim letschte Mail gschribe ha (mit Schmunzle, versproche).', true),
(19, ARRAY['nudge', 'passive-aggressive'], 'Resending with optimism and a hint of desperation.', 'Erneut gesendet mit Optimismus und einem Hauch Verzweiflung.', 'Nomol gschickt mit Optimismus und emene Hauch Verzwiflig.', true),
(20, ARRAY['nudge', 'waiting'], 'Still here. Still waiting. Still professional.', 'Immer noch hier. Warte immer noch. Immer noch professionell.', 'Immer no da. Wart immer no. Immer no professionell.', true),
(21, ARRAY['holiday', 'ooo'], 'Out of office. Inbox will be ignored with prejudice.', 'Abwesend. Postfach wird bewusst ignoriert.', 'Bin weg. Postfach wird absichtlich ignoriert.', true),
(22, ARRAY['holiday', 'ooo'], 'Gone. Don''t call, don''t write, don''t even think about it.', 'Weg. Nicht anrufen, nicht schreiben, nicht mal daran denken.', 'Weg. Nöd aalüte, nöd schriibe, nöd mal dra dänke.', true),
(23, ARRAY['holiday', 'ooo'], 'Currently unreachable and loving every minute of it.', 'Derzeit unerreichbar und geniesse jede Minute davon.', 'Momentan unerreichbar und gniesse jedi Sekunde defür.', true),
(24, ARRAY['holiday', 'ooo'], 'Out until [date]. Your email will age like fine wine in my inbox.', 'Abwesend bis [Datum]. Ihre E-Mail wird in meinem Postfach reifen wie ein guter Wein.', 'Weg bis [Datum]. Dis Mail wird i mim Postfach alte wie en guete Wii.', true),
(25, ARRAY['holiday', 'ooo'], 'On holiday. Emergency contact: literally anyone else.', 'Im Urlaub. Notfallkontakt: buchstäblich jede andere Person.', 'I de Ferie. Notfallkontakt: buchstäblich jede anderi Person.', true),
(26, ARRAY['monday', 'coffee'], 'Operating on coffee and good intentions.', 'Im Betrieb mit Kaffee und guten Vorsätzen.', 'Lauft mit Kafi und guete Vorsätz.', true),
(27, ARRAY['monday', 'morning'], 'Brain loading. Please wait.', 'Gehirn wird geladen. Bitte warten.', 'Hirni ladet. Bitte warte.', true),
(28, ARRAY['monday'], 'Monday version of myself.', 'Die Montagsversion von mir.', 'Mini Montags-Version.', true),
(29, ARRAY['monday', 'coffee'], 'Sent before my second coffee.', 'Gesendet vor dem zweiten Kaffee.', 'Gschickt vor em zweite Kafi.', true),
(30, ARRAY['monday'], 'Present, but only technically.', 'Anwesend, aber nur technisch.', 'Da, aber nur technisch.', true),
(31, ARRAY['midweek', 'meetings'], 'This meeting could have been an email.', 'Dieses Meeting hätte eine E-Mail sein können.', 'Das Meeting hätt e Mail chöne sii.', true),
(32, ARRAY['midweek', 'meetings'], 'Surviving on calendar invites.', 'Überlebe dank Kalendereinladungen.', 'Überlebe dank Kalendereiladige.', true),
(33, ARRAY['midweek', 'coffee'], 'Per my last coffee.', 'Gemäss meinem letzten Kaffee.', 'Gmäss mim letzte Kafi.', true),
(34, ARRAY['midweek'], 'Inbox zero remains a lifestyle goal.', 'Inbox Zero bleibt ein Lebensziel.', 'Inbox Zero isch es Läbensziel.', true),
(35, ARRAY['midweek', 'meetings'], 'Mid-week and fully booked.', 'Mitte der Woche und komplett ausgebucht.', 'Mittwuch und komplett verplant.', true),
(36, ARRAY['friday', 'weekend'], 'Mentally at the Apéro.', 'Gedanklich bereits beim Apéro.', 'Im Chopf scho bim Apéro.', true),
(37, ARRAY['friday'], 'Replies may slow down after 15:00.', 'Antworten verlangsamen sich ab 15:00 Uhr.', 'Antworte werded ab 3i langsamer.', true),
(38, ARRAY['friday'], 'Available for light topics only.', 'Nur noch für leichte Themen verfügbar.', 'Numme no für liechti Theme.', true),
(39, ARRAY['friday', 'weekend'], 'Weekend loading…', 'Wochenende wird geladen …', 'Wucheänd ladet …', true),
(40, ARRAY['friday'], 'Functioning until further notice.', 'Funktionsfähig bis auf Weiteres.', 'Funktioniert no bis uf Wiiters.', true),
(41, ARRAY['nudge', 'waiting'], 'Circling back politely.', 'Höfliches Nachfassen.', 'Höflichs Nachfasse.', true),
(42, ARRAY['nudge', 'waiting', 'friday'], 'Following up before the weekend does.', 'Nachfassen, bevor das Wochenende kommt.', 'Frog no churz, bevor s Wucheänd chunnt.', true),
(43, ARRAY['nudge', 'waiting'], 'Just resurfacing this.', 'Hole das kurz wieder hoch.', 'Hol das churz nomal ufe.', true),
(44, ARRAY['nudge', 'waiting'], 'In case this got buried.', 'Falls das untergegangen ist.', 'Falls das ungergange isch.', true),
(45, ARRAY['nudge', 'waiting', 'passive-aggressive'], 'Friendly reminder, still friendly.', 'Freundliche Erinnerung, immer noch freundlich.', 'Fründlichi Erinnerig, immer no fründlich.', true),
(46, ARRAY['holiday', 'ooo'], 'Out of office. Back with fresh patience.', 'Abwesend. Zurück mit neuer Geduld.', 'Abwäsend. Chume zrugg mit frischer Geduld.', true),
(47, ARRAY['holiday', 'ooo'], 'Currently unavailable and enjoying it.', 'Aktuell nicht erreichbar und zufrieden damit.', 'Grad nöd erreichbar und zfride demit.', true),
(48, ARRAY['holiday', 'ooo'], 'Gone. Emails will age gracefully.', 'Abwesend. E-Mails dürfen reifen.', 'Wäg. E-Mails dörfed chli riife.', true),
(49, ARRAY['holiday', 'ooo'], 'OOO with limited Wi-Fi and zero urgency.', 'Abwesend mit wenig WLAN und null Dringlichkeit.', 'Abwäsend mit wenig WLAN und null Dringlichkeit.', true),
(50, ARRAY['holiday', 'ooo'], 'Back soon. Probably relaxed.', 'Bald zurück. Wahrscheinlich entspannter.', 'Bald zrugg. Wahrschinli entspannter.', true);

-- Reset the sequence to continue from 51
SELECT setval('signatures_id_seq', 50, true);

