import { useState, useEffect, VStack, Text, TextField, Button, List, Section, NavigationStack, Navigation, Script} from "scripting";

const KEY = "muse_accounts_json";

type Account = {
id: string;
name: string;
note: string;
whatsapp: string;
weeklyUsed: string;
reset: string;
current: boolean;
};

function bar(pct: number) {
const n = Math.max(0, Math.min(10, Math.round(pct / 10)));
return "█".repeat(n) + "░".repeat(10 - n);
}

function uid() {
return "a" + Date.now().toString(36) + Math.floor(Math.random() * 10000).toString(36);
}

function App() {
const [accounts, setAccounts] = useState<Account[]>([]);
const [name, setName] = useState("");
const [weeklyUsed, setWeeklyUsed] = useState("");
const [reset, setReset] = useState("");
const [whatsapp, setWhatsapp] = useState("");
const [note, setNote] = useState("");
const [confirmDeleteId, setConfirmDeleteId] = useState("");
const [msg, setMsg] = useState("");

useEffect(() => {
(async () => {
try {
const raw = await Keychain.get(KEY);
if (raw) setAccounts(JSON.parse(raw));
} catch (e) {}
})();
}, []);

async function save(list: Account[]) {
setAccounts(list);
try {
await Keychain.set(KEY, JSON.stringify(list));
} catch (e) {}
}

function addAccount() {
if (!name.trim()) {
setMsg("先填账号名字");
return;
}
const a: Account = {
id: uid(),
name: name.trim(),
note: note.trim(),
whatsapp: whatsapp.trim(),
weeklyUsed: weeklyUsed.trim(),
reset: reset.trim(),
current: accounts.length === 0
};
save([...accounts, a]);
setName("");
setWeeklyUsed("");
setReset("");
setWhatsapp("");
setNote("");
setMsg("已添加 " + a.name);
}

function setCurrent(id: string) {
save(accounts.map((a) => ({...a, current: a.id === id})));
setMsg("已设为当前绑定");
}

function removeAccount(id: string) {
if (confirmDeleteId!== id) {
setConfirmDeleteId(id);
return;
}
setConfirmDeleteId("");
save(accounts.filter((a) => a.id!== id));
setMsg("已删除");
}

async function copySummary() {
const lines = accounts.map((a) => {
const cur = a.current? "": "";
return cur + a.name + "：周用量 " + (a.weeklyUsed || "?") + "%，重置 " + (a.reset || "?") + "，WhatsApp " + (a.whatsapp || "未填") + (a.note? "，" + a.note: "");
});
const text = lines.length? lines.join("\n"): "还没有账号";
try {
await Pasteboard.setString(text);
} catch (e) {}
setMsg("汇总已复制");
}

const current = accounts.find((a) => a.current);

return (
<NavigationStack>
<List navigationTitle="Muse 多账号">
<Section header={<Text>说明</Text>}>
<Text font="caption">备忘版：记账号、记额度、记哪个 WhatsApp 绑了哪个号。不能直连对话、不能自动切号、额度要自己填。完整多账号用叠号 App。</Text>
</Section>
<Section header={<Text>当前绑定</Text>}>
<Text>
{current
? current.name + "（周用量 " + (current.weeklyUsed || "?") + "%，重置 " + (current.reset || "?") + "）"
: "还没选，添加账号后点“设为当前绑定”"}
</Text>
</Section>
{accounts.map((a) => (
<Section key={a.id} header={<Text>{(a.current? "★ ": "") + a.name}</Text>}>
<Text>
周用量 {bar(Number(a.weeklyUsed) || 0)} {a.weeklyUsed || "?"}%
</Text>
<Text font="caption">重置：{a.reset || "未填"}</Text>
<Text font="caption">WhatsApp：{a.whatsapp || "未填"}</Text>
{a.note? <Text font="caption">备注：{a.note}</Text>: null}
<Button title={a.current? "当前绑定 ✓": "设为当前绑定"} action={() => setCurrent(a.id)} />
<Button
title={confirmDeleteId === a.id? "再点一次确认删除": "删除这个账号"}
role="destructive"
action={() => removeAccount(a.id)}
/>
</Section>
))}
<Section header={<Text>添加账号</Text>}>
<TextField title="账号名字" value={name} onChanged={setName} prompt="比如：主号 / 小号" />
<TextField title="周用量 %" value={weeklyUsed} onChanged={setWeeklyUsed} prompt="比如：51" />
<TextField title="重置时间" value={reset} onChanged={setReset} prompt="比如：12-10 12:02" />
<TextField title="WhatsApp" value={whatsapp} onChanged={setWhatsapp} prompt="绑了哪个 WhatsApp 号" />
<TextField title="备注" value={note} onChanged={setNote} prompt="比如：这个 Muse" />
<Button title="添加账号" action={addAccount} />
</Section>
<Section header={<Text>快捷操作</Text>}>
<Button
title="打开 muse.ai"
action={() => {
Safari.open("https://muse.ai");
}}
/>
<Button title="复制账号汇总" action={copySummary} />
</Section>
{msg? (
<Section>
<Text font="caption">{msg}</Text>
</Section>
): null}
</List>
</NavigationStack>
);
}

async function run() {
await Navigation.present({ element: <App />, modalPresentationStyle: "pageSheet"});
Script.exit();
}

run();
