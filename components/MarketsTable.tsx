"use client";

import React, { useEffect, useState } from "react";
import { ref, onValue, off } from "firebase/database";
import { database } from "@/lib/firebase";
import { CryptoPair } from "@/types/crypto";
import { TrendingUp, TrendingDown } from "lucide-react";

const MarketsTable = () => {
  const [hotList, setHotList] = useState<CryptoPair[]>([]);
  const [newList, setNewList] = useState<CryptoPair[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatedRows, setUpdatedRows] = useState<Set<string>>(new Set());
  const [activeListView, setActiveListView] = useState<"all" | "hot" | "new">("all");

  // Connect to firebase and listen for updates
  useEffect(() => {
    const hotListRef = ref(database, "hotList");
    const newListRef = ref(database, "newList");

    const unsubscribeHotList = onValue(hotListRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const pairs: CryptoPair[] = Object.keys(data).map((key) => ({
          ...data[key],
          id: key,
        }));
        setHotList(pairs);

        // pulse animation for updated rows
        pairs.forEach((pair) => {
          setUpdatedRows((prev) => new Set(prev).add(pair.id));
          setTimeout(() => {
            setUpdatedRows((prev) => {
              const newSet = new Set(prev);
              newSet.delete(pair.id);
              return newSet;
            });
          }, 500);
        });
      }
      setLoading(false);
    });

    const unsubscribeNewList = onValue(newListRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const pairs: CryptoPair[] = Object.keys(data).map((key) => ({
          ...data[key],
          id: key,
        }));
        setNewList(pairs);

        pairs.forEach((pair) => {
          setUpdatedRows((prev) => new Set(prev).add(pair.id));
          setTimeout(() => {
            setUpdatedRows((prev) => {
              const newSet = new Set(prev);
              newSet.delete(pair.id);
              return newSet;
            });
          }, 500);
        });
      }
    });

    // cleanup listeners
    return () => {
      off(hotListRef);
      off(newListRef);
    };
  }, []);

  // filter data based on selected tab
  let displayPairs: CryptoPair[] = [];
  if (activeListView === "all") {
    displayPairs = [...hotList, ...newList];
  } else if (activeListView === "hot") {
    displayPairs = [...hotList];
  } else if (activeListView === "new") {
    displayPairs = [...newList];
  }

  const formatNumber = (num: number, decimals: number = 2): string => {
    return new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(num);
  };

  const formatVolume = (num: number): string => {
    return new Intl.NumberFormat("en-IN", {
      notation: "compact",
      compactDisplay: "short",
    }).format(num);
  };

  return (
    <div className="w-full">
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-6">
          Markets Overview
        </h1>

        <div className="flex gap-4 md:gap-10 mb-6 bg-gray-200 dark:bg-koinbx-dark-row rounded-lg px-2 md:px-4 py-2 overflow-x-auto">
          <button
            onClick={() => setActiveListView("all")}
            className={`p-2 font-semibold text-sm md:text-base whitespace-nowrap transition-all border-b-2 ${
              activeListView === "all"
                ? "text-black dark:text-white border-black dark:border-white"
                : "text-gray-400 dark:text-gray-500 border-transparent"
            }`}
          >
            ALL MARKETS
          </button>
          <button
            onClick={() => setActiveListView("hot")}
            className={`p-2 font-semibold text-sm md:text-base whitespace-nowrap transition-all border-b-2 ${
              activeListView === "hot"
                ? "text-black dark:text-white border-black dark:border-white"
                : "text-gray-400 dark:text-gray-500 border-transparent"
            }`}
          >
            HOT LIST
          </button>
          <button
            onClick={() => setActiveListView("new")}
            className={`p-2 font-semibold text-sm md:text-base whitespace-nowrap transition-all border-b-2 ${
              activeListView === "new"
                ? "text-black dark:text-white border-black dark:border-white"
                : "text-gray-400 dark:text-gray-500 border-transparent"
            }`}
          >
            NEW LIST
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-koinbx-blue"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading market data...</p>
        </div>
      ) : (
        <>
          <div className="hidden md:block overflow-x-auto bg-white dark:bg-koinbx-dark-row rounded-lg shadow">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-koinbx-dark-row border-b dark:border-gray-700">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider w-48">
                    Pairs
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider w-40">
                    Price
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider w-36">
                    24 Hr High
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider w-36">
                    24 Hr Low
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider w-36">
                    24h Hr Change
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider w-36">
                    24h Volume
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider w-32">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {displayPairs.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-12 text-center text-gray-500 dark:text-gray-400"
                    >
                      No cryptocurrencies found
                    </td>
                  </tr>
                ) : (
                  displayPairs.map((pair) => (
                    <tr
                      key={pair.id}
                      className={`hover:bg-gray-50 dark:hover:bg-koinbx-dark-secondary transition ${
                        updatedRows.has(pair.id) ? "data-updated" : ""
                      }`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <span className="text-2xl mr-3">{pair.icon}</span>
                          <span className="font-medium text-gray-900 dark:text-gray-100">
                            {pair.pair}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900 dark:text-gray-100">
                        {formatNumber(pair.price)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-400">
                        {formatNumber(pair.high24h)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-400">
                        {formatNumber(pair.low24h)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div
                          className={`flex items-center font-semibold ${
                            pair.change24h >= 0
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {pair.change24h >= 0 ? (
                            <TrendingUp className="w-4 h-4 mr-1" />
                          ) : (
                            <TrendingDown className="w-4 h-4 mr-1" />
                          )}
                          {pair.change24h >= 0 ? "+" : ""}
                          {pair.change24h.toFixed(2)}%
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-400">
                        {formatVolume(pair.volume24h)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button className="px-4 py-1 border-2 border-koinbx-blue text-black dark:text-white rounded-3xl font-medium hover:bg-koinbx-blue hover:text-white transition">
                          Trade
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-4">
            {displayPairs.length === 0 ? (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400 bg-white dark:bg-koinbx-dark-row rounded-lg shadow">
                No cryptocurrencies found
              </div>
            ) : (
              displayPairs.map((pair) => (
                <div
                  key={pair.id}
                  className={`bg-white dark:bg-koinbx-dark-row rounded-lg shadow p-4 ${
                    updatedRows.has(pair.id) ? "data-updated" : ""
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">{pair.icon}</span>
                      <div>
                        <div className="font-semibold text-gray-900 dark:text-gray-100">
                          {pair.pair}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {pair.symbol}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg text-gray-900 dark:text-gray-100">
                        {formatNumber(pair.price)}
                      </div>
                      <div
                        className={`text-sm font-semibold flex items-center justify-end ${
                          pair.change24h >= 0
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {pair.change24h >= 0 ? (
                          <TrendingUp className="w-3 h-3 mr-1" />
                        ) : (
                          <TrendingDown className="w-3 h-3 mr-1" />
                        )}
                        {pair.change24h >= 0 ? "+" : ""}
                        {pair.change24h.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mb-3 text-sm">
                    <div>
                      <div className="text-gray-500 dark:text-gray-400">24h High</div>
                      <div className="font-medium text-gray-900 dark:text-gray-100">
                        {formatNumber(pair.high24h)}
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-500 dark:text-gray-400">24h Low</div>
                      <div className="font-medium text-gray-900 dark:text-gray-100">
                        {formatNumber(pair.low24h)}
                      </div>
                    </div>
                    <div className="col-span-2">
                      <div className="text-gray-500 dark:text-gray-400">24h Volume</div>
                      <div className="font-medium text-gray-900 dark:text-gray-100">
                        {formatVolume(pair.volume24h)}
                      </div>
                    </div>
                  </div>
                  <button className="w-full px-4 py-1 border-2 border-koinbx-blue text-black dark:text-white rounded-3xl font-medium hover:bg-koinbx-blue hover:text-white transition">
                    Trade
                  </button>
                </div>
              ))
            )}
          </div>
        </>
      )}

      <div className="mt-6 flex items-center justify-center text-sm text-gray-500 dark:text-gray-400">
        <span className="relative flex h-3 w-3 mr-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </span>
        Live data synced with Firebase Realtime Database
      </div>
    </div>
  );
};

export default MarketsTable;
