import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { useApp } from '../app-context';
import { authApi } from '../api';
import { brand } from '../config/brand';

export function Login() {
  const { setMe, navigate, toast, openModal } = useApp();
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e?: FormEvent<HTMLFormElement>) => {
    e?.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      if (tab === 'login') {
        const r = await authApi.login(username, password);
        setMe(r.user);
        toast('登录成功');
        if (r.user.showTutorial) openModal({ type: 'tutorial' });
        else navigate('board');
      } else {
        const r = await authApi.register(username, password, displayName);
        setMe(r.user);
        toast('注册成功');
        openModal({ type: 'tutorial' });
      }
    } catch (err) {
      toast(err instanceof Error ? err.message : '操作失败');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="brand">
          <div className="logo">{brand.name[0]}</div>
          <h1>{brand.name}</h1>
          <p>{brand.description} · 选题进度跟踪 · 作品验收结算一体化后台</p>
        </div>
        <Tabs value={tab} onValueChange={(v) => setTab(v as 'login' | 'register')}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">登录</TabsTrigger>
            <TabsTrigger value="register">注册成员</TabsTrigger>
          </TabsList>
          <form className="login-form" onSubmit={submit}>
            <TabsContent value="login" asChild>
              <div className="space-y-3">
                <div>
                  <Label htmlFor="login-username">用户名</Label>
                  <Input
                    id="login-username"
                    placeholder="用户名"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="login-password">密码</Label>
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="密码"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button loading={busy} onClick={() => submit()} type="button">
                  登 录
                </Button>
              </div>
            </TabsContent>
            <TabsContent value="register" asChild>
              <div className="space-y-3">
                <div>
                  <Label htmlFor="register-username">用户名</Label>
                  <Input
                    id="register-username"
                    placeholder="用户名"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="register-displayName">昵称（可选）</Label>
                  <Input
                    id="register-displayName"
                    placeholder="昵称"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="register-password">密码</Label>
                  <Input
                    id="register-password"
                    type="password"
                    placeholder="密码"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button loading={busy} onClick={() => submit()} type="button">
                  注 册
                </Button>
                <div className="hint">
                  注册后身份为「普通成员」，可发布/认领选题、提交作品
                </div>
              </div>
            </TabsContent>
          </form>
        </Tabs>
      </div>
    </div>
  );
}
