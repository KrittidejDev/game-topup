import { Mainlayouts } from "@/components";
import React, { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/router";
import { MOCK_CARD_GAME } from "@/utils/dataMockup/cardMockup";
import { Cards } from "@/components";
import { GameContainer } from "./styled";
import { CardsWidgetContainer } from "@/widgets/CardsWidget/styled";

const index = () => {
  const [query, setQuery] = useState("");
  const [typing, setTyping] = useState("");
  const norm = (s) => (s ?? "").toString().toLowerCase().trim();
  
  useEffect(() => {
    const t = setTimeout(() => setQuery(typing), 500);
    return () => clearTimeout(t);
  }, [typing])

  const filtered = useMemo(() => { //ใช้ กรองข้อมูลในการค้นหา
    const q = norm(query);
    if (!q) return MOCK_CARD_GAME;
    return MOCK_CARD_GAME.filter((g) => norm(g.title).includes(q));
  }, [query]);

  const router = useRouter();
  const _handleClickGame = (id) => router.push(`/purchase/${id}`);

  return (
    <Mainlayouts.NavAndFooterWithBanner>
      <CardsWidgetContainer>
        <GameContainer>
          <div className="title_list_card">เกมทั้งหมด</div>
          <div>
            <input
              value={typing}
              onChange={(e) => setTyping(e.target.value)}
              placeholder="ค้นหาเกม..."
              className="card_search"
            />
          </div>
          <div className="start_list_card"></div>
          <div className="card_wrap">
            {filtered.length === 0 ? (
              <div className="text-gray-500">ไม่พบผลลัพธ์สำหรับ “{query}”</div>
            ) : (
              filtered.map((e, i) => (
                <div className="card_item" key={e.id ?? i} onClick={() => _handleClickGame(e.id)}>
                  <Cards.CardsGame data={e} />
                </div>
              ))
            )}
          </div>
          <div className="end_list_card">สิ้นสุดรายการ</div>
        </GameContainer>
      </CardsWidgetContainer>
    </Mainlayouts.NavAndFooterWithBanner>
  );
};

export default index;
