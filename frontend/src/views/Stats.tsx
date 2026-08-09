import { useEffect, useState } from 'react';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { useApp } from '../app-context';
import { statsApi } from '../api';
import type { StatsAdmin, StatsMe } from '../types';
import { Loading, fmtMoney } from '../components/common';

function StatCard({ num, lbl }: { num: string | number; lbl: string }) {
  return (
    <div className="stat-card">
      <div className="num">{num}</div>
      <div className="lbl">{lbl}</div>
    </div>
  );
}

export function Stats() {
  const { me, toast, refreshView } = useApp();
  const [mine, setMine] = useState<StatsMe | null>(null);
  const [admin, setAdmin] = useState<StatsAdmin | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setMine(await statsApi.me());
        if (me?.role === 'admin') setAdmin(await statsApi.admin());
      } catch (e) {
        toast(e instanceof Error ? e.message : '加载失败');
      } finally {
        setLoading(false);
      }
    })();
  }, [me, toast, refreshView]);

  if (loading || !mine) return <Loading />;

  return (
    <div>
      <h3 style={{ margin: '0 0 14px' }}>我的数据</h3>
      <div className="stat-cards">
        <StatCard num={mine.claimed} lbl="认领选题" />
        <StatCard num={mine.inProgress} lbl="进行中" />
        <StatCard num={mine.finished} lbl="已完结" />
        <StatCard num={mine.pendingSettle} lbl="待结算" />
        <StatCard num={mine.settled} lbl="已结算" />
        <StatCard num={fmtMoney(mine.totalAmount)} lbl="累计稿酬" />
        <StatCard num={mine.published} lbl="我发布的" />
        <StatCard num={mine.favorites} lbl="我的收藏" />
      </div>

      {admin && (
        <>
          <h3 style={{ margin: '24px 0 14px' }}>团队总览</h3>
          <div className="stat-cards">
            <StatCard num={admin.total} lbl="选题总数" />
            <StatCard num={admin.pending} lbl="待认领" />
            <StatCard num={admin.inProgress} lbl="制作中" />
            <StatCard num={admin.review} lbl="待审核" />
            <StatCard num={admin.finished} lbl="已完结" />
            <StatCard num={admin.pendingSettleCount} lbl="待结算数" />
            <StatCard num={fmtMoney(admin.settledAmount)} lbl="已结算总额" />
            <StatCard num={fmtMoney(admin.unsettledAmount)} lbl="待结算总额" />
            <StatCard num={admin.weeklyCount} lbl="周结算次数" />
          </div>
          <h4 style={{ margin: '18px 0 10px' }}>成员接单完工榜</h4>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>成员</TableHead>
                <TableHead>接单上限</TableHead>
                <TableHead>认领数</TableHead>
                <TableHead>完结数</TableHead>
                <TableHead>已结算稿酬</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {admin.perMember.map((m) => (
                <TableRow key={m.id}>
                  <TableCell>{m.name}</TableCell>
                  <TableCell>{m.maxClaims}</TableCell>
                  <TableCell>{m.claimed}</TableCell>
                  <TableCell>{m.finished}</TableCell>
                  <TableCell>{fmtMoney(m.settledAmount)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </>
      )}
    </div>
  );
}
