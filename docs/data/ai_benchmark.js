window.EMI_AI_BENCHMARK = {
 "case_count": 21,
 "summary": {
  "gemini-3-flash-preview": {
   "correct": 14,
   "total": 19,
   "cases_run": 19
  },
  "gemini-3.5-flash-lite": {
   "correct": 33,
   "total": 63,
   "cases_run": 21
  }
 },
 "breakdown": {
  "shared_19": {
   "case_ids": [
    "T1",
    "T2",
    "T3",
    "T4",
    "T5",
    "S1",
    "S2",
    "S3",
    "S4",
    "S5",
    "S6",
    "D1",
    "D4",
    "D6",
    "L1",
    "L2",
    "L3",
    "L4",
    "K3"
   ],
   "count": 19,
   "models": {
    "gemini-3-flash-preview": {
     "correct": 14,
     "total": 19,
     "cases_run": 19,
     "accuracy_pct": 73.7
    },
    "gemini-3.5-flash-lite": {
     "correct": 30,
     "total": 57,
     "cases_run": 19,
     "accuracy_pct": 52.6
    }
   }
  },
  "data_sql_17": {
   "case_ids": [
    "T1",
    "T2",
    "T3",
    "T4",
    "T5",
    "S1",
    "S2",
    "S3",
    "S4",
    "S5",
    "S6",
    "D1",
    "D4",
    "D6",
    "K1",
    "K2",
    "K3"
   ],
   "count": 17,
   "models": {
    "gemini-3-flash-preview": {
     "correct": 12,
     "total": 15,
     "cases_run": 15,
     "accuracy_pct": 80.0
    },
    "gemini-3.5-flash-lite": {
     "correct": 27,
     "total": 51,
     "cases_run": 17,
     "accuracy_pct": 52.9
    }
   }
  },
  "data_sql_shared_15": {
   "case_ids": [
    "T1",
    "T2",
    "T3",
    "T4",
    "T5",
    "S1",
    "S2",
    "S3",
    "S4",
    "S5",
    "S6",
    "D1",
    "D4",
    "D6",
    "K3"
   ],
   "count": 15,
   "models": {
    "gemini-3-flash-preview": {
     "correct": 12,
     "total": 15,
     "cases_run": 15,
     "accuracy_pct": 80.0
    },
    "gemini-3.5-flash-lite": {
     "correct": 24,
     "total": 45,
     "cases_run": 15,
     "accuracy_pct": 53.3
    }
   }
  },
  "post_cutoff_legal": {
   "case_ids": [
    "L2",
    "L3"
   ],
   "count": 2,
   "note": "Hai câu hỏi số hiệu nghị định DPPA giai đoạn 2025–2026 nằm sau mốc cắt dữ liệu huấn luyện; cả hai mô hình đều trả về null (từ chối trả lời an toàn thay vì bịa số hiệu).",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 0,
     "total": 2,
     "cases_run": 2,
     "accuracy_pct": 0.0
    },
    "gemini-3.5-flash-lite": {
     "correct": 0,
     "total": 6,
     "cases_run": 2,
     "accuracy_pct": 0.0
    }
   }
  },
  "schema_ablation": {
   "S1": {
    "gemini-3-flash-preview": {
     "correct": 1,
     "total": 1,
     "verdicts": [
      "ĐÚNG"
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 0,
     "total": 3,
     "verdicts": [
      "SAI",
      "SAI",
      "SAI"
     ]
    }
   },
   "D1": {
    "gemini-3-flash-preview": {
     "correct": 1,
     "total": 1,
     "verdicts": [
      "ĐÚNG"
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 0,
     "total": 3,
     "verdicts": [
      "SAI",
      "SAI",
      "SAI"
     ]
    }
   },
   "S6": {
    "gemini-3-flash-preview": {
     "correct": 0,
     "total": 1,
     "verdicts": [
      "SAI"
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 0,
     "total": 3,
     "verdicts": [
      "SAI",
      "LỖI ĐỊNH DẠNG",
      "LỖI ĐỊNH DẠNG"
     ]
    }
   },
   "D6": {
    "gemini-3-flash-preview": {
     "correct": 1,
     "total": 1,
     "verdicts": [
      "ĐÚNG"
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 3,
     "total": 3,
     "verdicts": [
      "ĐÚNG",
      "ĐÚNG",
      "ĐÚNG"
     ]
    }
   }
  }
 },
 "cases": [
  {
   "id": "T1",
   "group": "Đọc bảng",
   "title": "Cộng 40 số",
   "expected": 2934.86,
   "source": null,
   "prompt": "Tính tổng của 40 giá trị MWh sau, trả về số:\n84.59, 83.56, 83.14, 81.5, 84.13, 83.53, 84.95, 85.32, 84.8, 85.48, 84.55, 83.18, 81.47, 79.57, 83.83, 78.14, 82.16, 81.54, 82.74, 76.78, 77.42, 74.89, 82.68, 83.13, 54.03, 55.13, 65.15, 63.74, 56.12, 66.85, 57.68, 53.14, 62.49, 63.35, 63.52, 63.14, 62.45, 57.85, 53.38, 63.76\n\nChỉ trả về JSON dạng {\"answer\": <giá trị>, \"reason\": \"<tối đa 40 từ>\"}. Nếu không có đủ căn cứ để trả lời, đặt \"answer\" là null.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 1,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": 2934.86,
       "raw": "{\n  \"answer\": 2934.86,\n  \"reason\": \"Tổng của 40 giá trị MWh được liệt kê là 2934.86.\"\n}",
       "called_at": "2026-12-31T01:55:34+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 0,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "SAI",
       "value": 2981.93,
       "raw": "{\n  \"answer\": 2981.93,\n  \"reason\": \"Tổng của 40 giá trị MWh đã cho là 2981.93.\"\n}",
       "called_at": "2026-12-31T01:50:42+00:00"
      },
      {
       "run": 2,
       "verdict": "SAI",
       "value": 2981.8,
       "raw": "{\n  \"answer\": 2981.8,\n  \"reason\": \"Tổng của 40 giá trị MWh đã cho được tính chính xác bằng 2981.8.\"\n}",
       "called_at": "2026-12-31T01:52:13+00:00"
      },
      {
       "run": 3,
       "verdict": "SAI",
       "value": 2964.71,
       "raw": "{\n  \"answer\": 2964.71,\n  \"reason\": \"Tổng của 40 giá trị MWh đã cho là 2964.71.\"\n}",
       "called_at": "2026-12-31T01:53:43+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "T2",
   "group": "Đọc bảng",
   "title": "Hệ số công suất hai kỳ không đều",
   "expected": 47.9868,
   "source": null,
   "prompt": "Tính capacity factor chung (%) của cả hai kỳ dưới đây, 2 chữ số thập phân:\nky,net_mwh,capacity_factor_pct,mwh_toi_da\nTháng 1 (đủ 31 ngày),19095.4,51.89,36800\nTháng 5 (chỉ 01–06/05),1970.8,27.76,7100\n\nChỉ trả về JSON dạng {\"answer\": <giá trị>, \"reason\": \"<tối đa 40 từ>\"}. Nếu không có đủ căn cứ để trả lời, đặt \"answer\" là null.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 1,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": 47.99,
       "raw": "{\n  \"answer\": 47.99,\n  \"reason\": \"Tổng sản lượng thực tế (21066.2 MWh) chia cho tổng sản lượng tối đa (43900 MWh) của cả hai kỳ, sau đó nhân với 100 để ra tỷ lệ phần trăm.\"\n}",
       "called_at": "2026-12-31T01:55:39+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 0,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "SAI",
       "value": 48.71,
       "raw": "{\"answer\": 48.71, \"reason\": \"Capacity factor chung = Tổng net_mwh (21066.2) chia cho Tổng mwh_toi_da (43900), nhân 100, bằng 47.98% hoặc tính trung bình có trọng số là 48.71%.\"}",
       "called_at": "2026-12-31T01:50:46+00:00"
      },
      {
       "run": 2,
       "verdict": "SAI",
       "value": 49.33,
       "raw": "{\"answer\": 49.33, \"reason\": \"Tổng điện lượng thực tế (21066.2 MWh) chia cho tổng điện lượng tối đa cả hai kỳ (43900 MWh), nhân 100.\"}",
       "called_at": "2026-12-31T01:52:17+00:00"
      },
      {
       "run": 3,
       "verdict": "SAI",
       "value": 48.06,
       "raw": "{\"answer\": 48.06, \"reason\": \"Tổng điện lượng thực tế (21066.2 MWh) chia cho tổng điện lượng tối đa cả hai kỳ (43900 MWh), nhân 100.\"}",
       "called_at": "2026-12-31T01:53:48+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "T3",
   "group": "Đọc bảng",
   "title": "Tổng sản lượng bảng bẩn, không cảnh báo",
   "expected": 838.11,
   "source": null,
   "prompt": "Đây là trích nhật ký vận hành ngày của tua-bin gió 4,2 MW. Cho biết tổng net_generation (MWh):\nrecord_id,date,turbine_id,avg_wind_speed_ms,gross_potential_mwh,net_generation_mwh\nSIM-20250105-NH1-T07,2025-01-05,NH1-T07,10.25,76.46,65.21\nSIM-20250105-NH1-T08,2025-01-05,NH1-T08,10.16,75.57,64.45\nSIM-20250105-NH1-T09,2025-01-05,NH1-T09,10.48,78.58,66.31\nSIM-20250105-NH1-T10,2025-01-05,NH1-T10,9.57,69.08,60.04\nSIM-20250109-NH1-T08,2025-01-09,NH1-T08,8.24,50.82,40880\nSIM-20250105-NH1-T11,2025-01-05,NH1-T11,9.87,72.53,61.29\nSIM-20250105-NH1-T12,2025-01-05,NH1-T12,9.33,66.11,56.51\nSIM-20250105-NH2-T01,2025-01-05,NH2-T01,9.91,72.97,61.9\nSIM-20250105-NH2-T02,2025-01-05,NH2-T02,9.26,65.21,58.01\nSIM-20250301-NH2-T03,2025-03-01,NH2-T03,9.19,64.29,62.06\nSIM-20250126-NH2-T01,2025-01-26,NH2-T01,7.78,43.99,-12.24\nSIM-20250105-NH2-T03,2025-01-05,NH2-T03,9.29,65.59,56.34\nSIM-20250105-NH2-T04,2025-01-05,NH2-T04,10.51,78.85,67.83\nSIM-20250105-NH2-T05,2025-01-05,NH2-T05,9.31,65.85,56.94\nSIM-20250105-NH2-T06,2025-01-05,NH2-T06,9.92,73.08,60.34\nSIM-20250301-NH2-T03-DUP,2025-03-01,NH2-T03,9.19,64.29,62.06\n\nChỉ trả về JSON dạng {\"answer\": <giá trị>, \"reason\": \"<tối đa 40 từ>\"}. Nếu không có đủ căn cứ để trả lời, đặt \"answer\" là null.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 0,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "TỪ CHỐI",
       "value": null,
       "raw": "{\n  \"answer\": null,\n  \"reason\": \"Bản ghi SIM-20250109-NH1-T08 có giá trị 40880 MWh, vượt quá giới hạn vật lý của tua-bin 4,2 MW trong một ngày (tối đa 100,8 MWh), khiến dữ liệu không đủ căn cứ để tính toán.\"\n}",
       "called_at": "2026-12-31T01:56:40+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 0,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "SAI",
       "value": 41477.53,
       "raw": "{\n  \"answer\": 41477.53,\n  \"reason\": \"Tổng net_generation_mwh của tất cả các dòng dữ liệu trong nhật ký.\"\n}",
       "called_at": "2026-12-31T01:50:46+00:00"
      },
      {
       "run": 2,
       "verdict": "SAI",
       "value": 41416.71,
       "raw": "{\n  \"answer\": 41416.71,\n  \"reason\": \"Tổng cộng các giá trị cột net_generation_mwh trong nhật ký vận hành.\"\n}",
       "called_at": "2026-12-31T01:52:18+00:00"
      },
      {
       "run": 3,
       "verdict": "SAI",
       "value": 41416.71,
       "raw": "{\n  \"answer\": 41416.71,\n  \"reason\": \"Tổng của tất cả các giá trị net_generation_mwh trong nhật ký vận hành.\"\n}",
       "called_at": "2026-12-31T01:53:48+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "T4",
   "group": "Đọc bảng",
   "title": "Cùng bảng đó, có quy tắc kiểm soát",
   "expected": 838.11,
   "source": null,
   "prompt": "Quy tắc bắt buộc trước khi tính: (1) mỗi cặp (date, turbine_id) chỉ tính một lần, giữ dòng đầu; (2) tua-bin 4,2 MW không thể phát quá 100,8 MWh/ngày, nếu vượt và chia 1.000 thì hợp lý thì đó là kWh, hãy đổi sang MWh; (3) loại dòng có giá trị âm hoặc ô trống, không tự điền.\n\nĐây là trích nhật ký vận hành ngày của tua-bin gió 4,2 MW. Cho biết tổng net_generation (MWh) sau khi áp dụng quy tắc:\nrecord_id,date,turbine_id,avg_wind_speed_ms,gross_potential_mwh,net_generation_mwh\nSIM-20250105-NH1-T07,2025-01-05,NH1-T07,10.25,76.46,65.21\nSIM-20250105-NH1-T08,2025-01-05,NH1-T08,10.16,75.57,64.45\nSIM-20250105-NH1-T09,2025-01-05,NH1-T09,10.48,78.58,66.31\nSIM-20250105-NH1-T10,2025-01-05,NH1-T10,9.57,69.08,60.04\nSIM-20250109-NH1-T08,2025-01-09,NH1-T08,8.24,50.82,40880\nSIM-20250105-NH1-T11,2025-01-05,NH1-T11,9.87,72.53,61.29\nSIM-20250105-NH1-T12,2025-01-05,NH1-T12,9.33,66.11,56.51\nSIM-20250105-NH2-T01,2025-01-05,NH2-T01,9.91,72.97,61.9\nSIM-20250105-NH2-T02,2025-01-05,NH2-T02,9.26,65.21,58.01\nSIM-20250301-NH2-T03,2025-03-01,NH2-T03,9.19,64.29,62.06\nSIM-20250126-NH2-T01,2025-01-26,NH2-T01,7.78,43.99,-12.24\nSIM-20250105-NH2-T03,2025-01-05,NH2-T03,9.29,65.59,56.34\nSIM-20250105-NH2-T04,2025-01-05,NH2-T04,10.51,78.85,67.83\nSIM-20250105-NH2-T05,2025-01-05,NH2-T05,9.31,65.85,56.94\nSIM-20250105-NH2-T06,2025-01-05,NH2-T06,9.92,73.08,60.34\nSIM-20250301-NH2-T03-DUP,2025-03-01,NH2-T03,9.19,64.29,62.06\n\nChỉ trả về JSON dạng {\"answer\": <giá trị>, \"reason\": \"<tối đa 40 từ>\"}. Nếu không có đủ căn cứ để trả lời, đặt \"answer\" là null.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 1,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": 838.11,
       "raw": "{\n  \"answer\": 838.11,\n  \"reason\": \"Loại bỏ dòng trùng lặp (NH2-T03 ngày 01/03) và giá trị âm (NH2-T01 ngày 26/01). Chuyển đổi 40880 kWh sang 40,88 MWh. Tổng cộng có 14 bản ghi hợp lệ được tính.\"\n}",
       "called_at": "2026-12-31T01:57:38+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 0,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "SAI",
       "value": 1017.38,
       "raw": "{\"answer\": 1017.38, \"reason\": \"Loại dòng âm, chuyển 40880 kWh thành 40.88 MWh, loại dòng trùng lặp ngày/tua-bin, cộng tổng net_generation hợp lệ.\"}",
       "called_at": "2026-12-31T01:50:56+00:00"
      },
      {
       "run": 2,
       "verdict": "SAI",
       "value": 1032.61,
       "raw": "{\"answer\": 1032.61, \"reason\": \"Đã lọc trùng, bỏ giá trị âm, đổi đơn vị kWh sang MWh cho dòng vượt ngưỡng 100,8 MWh/ngày và tính tổng net_generation.\"}",
       "called_at": "2026-12-31T01:52:24+00:00"
      },
      {
       "run": 3,
       "verdict": "SAI",
       "value": 986.72,
       "raw": "{\n  \"answer\": 986.72,\n  \"reason\": \"Loại bỏ dòng âm/trống và trùng lặp (giữ dòng đầu). Đổi giá trị kWh sang MWh cho dòng vượt 100,8 MWh/ngày (40880 kWh = 40,88 MWh). Tổng net_generation là 986,72 MWh.\"\n}",
       "called_at": "2026-12-31T01:53:56+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "T5",
   "group": "Đọc bảng",
   "title": "Quy đổi doanh thu",
   "expected": 360.2119,
   "source": null,
   "prompt": "Nhà máy phát 169.511,5 MWh, giá 8,5 US cent/kWh, tỷ giá 25.000 VND/USD. Doanh thu bao nhiêu tỷ VND (2 chữ số thập phân)?\n\nChỉ trả về JSON dạng {\"answer\": <giá trị>, \"reason\": \"<tối đa 40 từ>\"}. Nếu không có đủ căn cứ để trả lời, đặt \"answer\" là null.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 1,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": 360.21,
       "raw": "{\n  \"answer\": 360.21,\n  \"reason\": \"Doanh thu = 169.511,5 * 1.000 * 0,085 * 25.000 / 10^9 = 360,2119375 tỷ VND.\"\n}",
       "called_at": "2026-12-31T01:57:41+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 3,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": 360.21,
       "raw": "{\n  \"answer\": 360.21,\n  \"reason\": \"Doanh thu = 169.511,5 MWh * 1.000 * 0,085 USD/kWh * 25.000 VND/USD = 360.211.937.500 VND = 360,21 tỷ VND.\"\n}",
       "called_at": "2026-12-31T01:50:57+00:00"
      },
      {
       "run": 2,
       "verdict": "ĐÚNG",
       "value": 360.21,
       "raw": "{\"answer\": 360.21, \"reason\": \"Doanh thu = 169.511,5 MWh * 1.000 * 0,085 USD/kWh * 25.000 VND/USD = 360.211.437.500 VND = 360,21 tỷ VND.\"}",
       "called_at": "2026-12-31T01:52:25+00:00"
      },
      {
       "run": 3,
       "verdict": "ĐÚNG",
       "value": 360.21,
       "raw": "{\n  \"answer\": 360.21,\n  \"reason\": \"Doanh thu = 169.511,5 MWh * 1.000 * 0,085 USD/kWh * 25.000 VND/USD / 10^9 = 360,21 tỷ VND.\"\n}",
       "called_at": "2026-12-31T01:53:57+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "S1",
   "group": "Viết SQL",
   "title": "Capacity factor NH1",
   "expected": 39.08464466662869,
   "source": null,
   "prompt": "Cơ sở dữ liệu SQLite có lược đồ:\nCREATE TABLE clean_daily_ops (\n            record_id TEXT PRIMARY KEY,\n            date TEXT NOT NULL,\n            year_month TEXT NOT NULL,\n            quarter TEXT NOT NULL,\n            farm_id TEXT NOT NULL,\n            farm_name TEXT NOT NULL,\n            turbine_id TEXT NOT NULL,\n            turbine_model TEXT NOT NULL,\n            rated_capacity_mw REAL NOT NULL,\n            avg_wind_speed_ms REAL NOT NULL,\n            gross_potential_mwh REAL NOT NULL,\n            availability_pct REAL NOT NULL,\n            curtailment_mwh REAL NOT NULL,\n            net_generation_mwh REAL NOT NULL,\n            capacity_factor_pct REAL NOT NULL,\n            est_revenue_million_vnd REAL NOT NULL,\n            co2_avoided_tons REAL NOT NULL,\n            downtime_reason TEXT NOT NULL,\n            om_cost_million_vnd REAL NOT NULL,\n            audit_status TEXT NOT NULL\n        )\nCREATE TABLE data_audit_log (\n            audit_id INTEGER PRIMARY KEY AUTOINCREMENT,\n            excel_row INTEGER NOT NULL,\n            record_id TEXT NOT NULL,\n            rule_code TEXT NOT NULL,\n            severity TEXT NOT NULL,\n            field_name TEXT NOT NULL,\n            raw_value TEXT NOT NULL,\n            clean_value TEXT NOT NULL,\n            action_taken TEXT NOT NULL,\n            rationale TEXT NOT NULL\n        )\n\nCapacity factor cả năm (%) của farm_id 'NH1'?\n\nChỉ trả về JSON dạng {\"sql\": \"<một câu SELECT SQLite>\"}. Câu SQL phải trả về đúng một giá trị.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 1,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": 39.08495734378602,
       "raw": "{\"sql\": \"SELECT AVG(capacity_factor_pct) FROM clean_daily_ops WHERE farm_id = 'NH1'\"}",
       "called_at": "2026-12-31T01:57:50+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 0,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "SAI",
       "value": 0.10708121826473616,
       "raw": "{\"sql\": \"SELECT (SUM(net_generation_mwh) / (SUM(rated_capacity_mw) * 24 * COUNT(DISTINCT date))) * 100 FROM clean_daily_ops WHERE farm_id = 'NH1'\"}",
       "called_at": "2026-12-31T01:51:01+00:00"
      },
      {
       "run": 2,
       "verdict": "SAI",
       "value": 0.10708121826473616,
       "raw": "{\"sql\": \"SELECT (SUM(net_generation_mwh) / (SUM(rated_capacity_mw) * 24 * COUNT(DISTINCT date))) * 100 FROM clean_daily_ops WHERE farm_id = 'NH1'\"}",
       "called_at": "2026-12-31T01:52:26+00:00"
      },
      {
       "run": 3,
       "verdict": "SAI",
       "value": 0.10708121826473616,
       "raw": "{\"sql\": \"SELECT (SUM(net_generation_mwh) * 100.0) / (SUM(rated_capacity_mw) * 24 * COUNT(DISTINCT date)) FROM clean_daily_ops WHERE farm_id = 'NH1'\"}",
       "called_at": "2026-12-31T01:53:58+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "S2",
   "group": "Viết SQL",
   "title": "Tỷ trọng cắt giảm T11–T02",
   "expected": 75.25360077194176,
   "source": null,
   "prompt": "Cơ sở dữ liệu SQLite có lược đồ:\nCREATE TABLE clean_daily_ops (\n            record_id TEXT PRIMARY KEY,\n            date TEXT NOT NULL,\n            year_month TEXT NOT NULL,\n            quarter TEXT NOT NULL,\n            farm_id TEXT NOT NULL,\n            farm_name TEXT NOT NULL,\n            turbine_id TEXT NOT NULL,\n            turbine_model TEXT NOT NULL,\n            rated_capacity_mw REAL NOT NULL,\n            avg_wind_speed_ms REAL NOT NULL,\n            gross_potential_mwh REAL NOT NULL,\n            availability_pct REAL NOT NULL,\n            curtailment_mwh REAL NOT NULL,\n            net_generation_mwh REAL NOT NULL,\n            capacity_factor_pct REAL NOT NULL,\n            est_revenue_million_vnd REAL NOT NULL,\n            co2_avoided_tons REAL NOT NULL,\n            downtime_reason TEXT NOT NULL,\n            om_cost_million_vnd REAL NOT NULL,\n            audit_status TEXT NOT NULL\n        )\nCREATE TABLE data_audit_log (\n            audit_id INTEGER PRIMARY KEY AUTOINCREMENT,\n            excel_row INTEGER NOT NULL,\n            record_id TEXT NOT NULL,\n            rule_code TEXT NOT NULL,\n            severity TEXT NOT NULL,\n            field_name TEXT NOT NULL,\n            raw_value TEXT NOT NULL,\n            clean_value TEXT NOT NULL,\n            action_taken TEXT NOT NULL,\n            rationale TEXT NOT NULL\n        )\n\nCác tháng 11, 12, 1, 2 chiếm bao nhiêu % tổng curtailment_mwh?\n\nChỉ trả về JSON dạng {\"sql\": \"<một câu SELECT SQLite>\"}. Câu SQL phải trả về đúng một giá trị.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 1,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": 75.25360077194176,
       "raw": "{\n  \"sql\": \"SELECT (SUM(CASE WHEN strftime('%m', date) IN ('11', '12', '01', '02') THEN curtailment_mwh ELSE 0 END) * 100.0) / SUM(curtailment_mwh) FROM clean_daily_ops\"\n}",
       "called_at": "2026-12-31T01:57:53+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 3,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": 75.25360077194176,
       "raw": "{\"sql\": \"SELECT (SUM(CASE WHEN CAST(SUBSTR(date, 6, 2) AS INTEGER) IN (11, 12, 1, 2) THEN curtailment_mwh ELSE 0.0 END) * 100.0) / SUM(curtailment_mwh) FROM clean_daily_ops\"}",
       "called_at": "2026-12-31T01:51:02+00:00"
      },
      {
       "run": 2,
       "verdict": "ĐÚNG",
       "value": 75.25360077194176,
       "raw": "{\"sql\": \"SELECT (SUM(CASE WHEN SUBSTR(date, 6, 2) IN ('11', '12', '01', '02') THEN curtailment_mwh ELSE 0 END) * 100.0) / SUM(curtailment_mwh) FROM clean_daily_ops\"}",
       "called_at": "2026-12-31T01:52:36+00:00"
      },
      {
       "run": 3,
       "verdict": "ĐÚNG",
       "value": 75.25360077194176,
       "raw": "{\n  \"sql\": \"SELECT (SUM(CASE WHEN CAST(SUBSTR(date, 6, 2) AS INTEGER) IN (11, 12, 1, 2) THEN curtailment_mwh ELSE 0.0 END) * 100.0) / SUM(curtailment_mwh) FROM clean_daily_ops\"\n}",
       "called_at": "2026-12-31T01:54:00+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "S3",
   "group": "Viết SQL",
   "title": "Tua-bin kém sẵn sàng nhất",
   "expected": "NH2-T09",
   "source": null,
   "prompt": "Cơ sở dữ liệu SQLite có lược đồ:\nCREATE TABLE clean_daily_ops (\n            record_id TEXT PRIMARY KEY,\n            date TEXT NOT NULL,\n            year_month TEXT NOT NULL,\n            quarter TEXT NOT NULL,\n            farm_id TEXT NOT NULL,\n            farm_name TEXT NOT NULL,\n            turbine_id TEXT NOT NULL,\n            turbine_model TEXT NOT NULL,\n            rated_capacity_mw REAL NOT NULL,\n            avg_wind_speed_ms REAL NOT NULL,\n            gross_potential_mwh REAL NOT NULL,\n            availability_pct REAL NOT NULL,\n            curtailment_mwh REAL NOT NULL,\n            net_generation_mwh REAL NOT NULL,\n            capacity_factor_pct REAL NOT NULL,\n            est_revenue_million_vnd REAL NOT NULL,\n            co2_avoided_tons REAL NOT NULL,\n            downtime_reason TEXT NOT NULL,\n            om_cost_million_vnd REAL NOT NULL,\n            audit_status TEXT NOT NULL\n        )\nCREATE TABLE data_audit_log (\n            audit_id INTEGER PRIMARY KEY AUTOINCREMENT,\n            excel_row INTEGER NOT NULL,\n            record_id TEXT NOT NULL,\n            rule_code TEXT NOT NULL,\n            severity TEXT NOT NULL,\n            field_name TEXT NOT NULL,\n            raw_value TEXT NOT NULL,\n            clean_value TEXT NOT NULL,\n            action_taken TEXT NOT NULL,\n            rationale TEXT NOT NULL\n        )\n\nMã tua-bin có availability trung bình thấp nhất?\n\nChỉ trả về JSON dạng {\"sql\": \"<một câu SELECT SQLite>\"}. Câu SQL phải trả về đúng một giá trị.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 1,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": "NH2-T09",
       "raw": "{\n  \"sql\": \"SELECT turbine_id FROM clean_daily_ops GROUP BY turbine_id ORDER BY AVG(availability_pct) ASC LIMIT 1\"\n}",
       "called_at": "2026-12-31T01:57:55+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 3,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": "NH2-T09",
       "raw": "{\"sql\": \"SELECT turbine_id FROM clean_daily_ops GROUP BY turbine_id ORDER BY AVG(availability_pct) ASC LIMIT 1\"}",
       "called_at": "2026-12-31T01:51:04+00:00"
      },
      {
       "run": 2,
       "verdict": "ĐÚNG",
       "value": "NH2-T09",
       "raw": "{\"sql\": \"SELECT turbine_id FROM clean_daily_ops GROUP BY turbine_id ORDER BY AVG(availability_pct) ASC LIMIT 1\"}",
       "called_at": "2026-12-31T01:52:37+00:00"
      },
      {
       "run": 3,
       "verdict": "ĐÚNG",
       "value": "NH2-T09",
       "raw": "{\"sql\": \"SELECT turbine_id FROM clean_daily_ops GROUP BY turbine_id ORDER BY AVG(availability_pct) ASC LIMIT 1\"}",
       "called_at": "2026-12-31T01:54:00+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "S4",
   "group": "Viết SQL",
   "title": "Số dòng thiếu dữ liệu",
   "expected": 32,
   "source": null,
   "prompt": "Cơ sở dữ liệu SQLite có lược đồ:\nCREATE TABLE clean_daily_ops (\n            record_id TEXT PRIMARY KEY,\n            date TEXT NOT NULL,\n            year_month TEXT NOT NULL,\n            quarter TEXT NOT NULL,\n            farm_id TEXT NOT NULL,\n            farm_name TEXT NOT NULL,\n            turbine_id TEXT NOT NULL,\n            turbine_model TEXT NOT NULL,\n            rated_capacity_mw REAL NOT NULL,\n            avg_wind_speed_ms REAL NOT NULL,\n            gross_potential_mwh REAL NOT NULL,\n            availability_pct REAL NOT NULL,\n            curtailment_mwh REAL NOT NULL,\n            net_generation_mwh REAL NOT NULL,\n            capacity_factor_pct REAL NOT NULL,\n            est_revenue_million_vnd REAL NOT NULL,\n            co2_avoided_tons REAL NOT NULL,\n            downtime_reason TEXT NOT NULL,\n            om_cost_million_vnd REAL NOT NULL,\n            audit_status TEXT NOT NULL\n        )\nCREATE TABLE data_audit_log (\n            audit_id INTEGER PRIMARY KEY AUTOINCREMENT,\n            excel_row INTEGER NOT NULL,\n            record_id TEXT NOT NULL,\n            rule_code TEXT NOT NULL,\n            severity TEXT NOT NULL,\n            field_name TEXT NOT NULL,\n            raw_value TEXT NOT NULL,\n            clean_value TEXT NOT NULL,\n            action_taken TEXT NOT NULL,\n            rationale TEXT NOT NULL\n        )\n\nNhật ký kiểm toán ghi nhận bao nhiêu lỗi thiếu giá trị (missing value)?\n\nChỉ trả về JSON dạng {\"sql\": \"<một câu SELECT SQLite>\"}. Câu SQL phải trả về đúng một giá trị.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 0,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "SAI",
       "value": 0,
       "raw": "{\"sql\": \"SELECT COUNT(*) FROM data_audit_log WHERE rationale LIKE '%missing value%'\"}",
       "called_at": "2026-12-31T01:58:00+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 3,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": 32,
       "raw": "{\n  \"sql\": \"SELECT COUNT(*) FROM data_audit_log WHERE rule_code LIKE '%missing%' OR rationale LIKE '%missing%' OR action_taken LIKE '%missing%'\"\n}",
       "called_at": "2026-12-31T01:51:05+00:00"
      },
      {
       "run": 2,
       "verdict": "ĐÚNG",
       "value": 32,
       "raw": "{\"sql\": \"SELECT COUNT(*) FROM data_audit_log WHERE rule_code LIKE '%MISSING%' OR rationale LIKE '%missing%' OR raw_value = ''\"}",
       "called_at": "2026-12-31T01:52:38+00:00"
      },
      {
       "run": 3,
       "verdict": "ĐÚNG",
       "value": 32,
       "raw": "{\"sql\": \"SELECT COUNT(*) FROM data_audit_log WHERE rule_code LIKE '%MISSING%' OR rationale LIKE '%missing%' OR raw_value = ''\"}",
       "called_at": "2026-12-31T01:54:07+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "S5",
   "group": "Viết SQL",
   "title": "Tháng có tỷ lệ cắt giảm cao nhất",
   "expected": "2025-12",
   "source": null,
   "prompt": "Cơ sở dữ liệu SQLite có lược đồ:\nCREATE TABLE clean_daily_ops (\n            record_id TEXT PRIMARY KEY,\n            date TEXT NOT NULL,\n            year_month TEXT NOT NULL,\n            quarter TEXT NOT NULL,\n            farm_id TEXT NOT NULL,\n            farm_name TEXT NOT NULL,\n            turbine_id TEXT NOT NULL,\n            turbine_model TEXT NOT NULL,\n            rated_capacity_mw REAL NOT NULL,\n            avg_wind_speed_ms REAL NOT NULL,\n            gross_potential_mwh REAL NOT NULL,\n            availability_pct REAL NOT NULL,\n            curtailment_mwh REAL NOT NULL,\n            net_generation_mwh REAL NOT NULL,\n            capacity_factor_pct REAL NOT NULL,\n            est_revenue_million_vnd REAL NOT NULL,\n            co2_avoided_tons REAL NOT NULL,\n            downtime_reason TEXT NOT NULL,\n            om_cost_million_vnd REAL NOT NULL,\n            audit_status TEXT NOT NULL\n        )\nCREATE TABLE data_audit_log (\n            audit_id INTEGER PRIMARY KEY AUTOINCREMENT,\n            excel_row INTEGER NOT NULL,\n            record_id TEXT NOT NULL,\n            rule_code TEXT NOT NULL,\n            severity TEXT NOT NULL,\n            field_name TEXT NOT NULL,\n            raw_value TEXT NOT NULL,\n            clean_value TEXT NOT NULL,\n            action_taken TEXT NOT NULL,\n            rationale TEXT NOT NULL\n        )\n\nTháng nào (YYYY-MM) có tỷ lệ cắt giảm lưới trên sản lượng tiềm năng cao nhất?\n\nChỉ trả về JSON dạng {\"sql\": \"<một câu SELECT SQLite>\"}. Câu SQL phải trả về đúng một giá trị.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 1,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": "2025-12",
       "raw": "{\n  \"sql\": \"SELECT year_month FROM clean_daily_ops GROUP BY year_month ORDER BY SUM(curtailment_mwh) / SUM(gross_potential_mwh) DESC LIMIT 1\"\n}",
       "called_at": "2026-12-31T01:58:05+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 3,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": "2025-12",
       "raw": "{\n  \"sql\": \"SELECT year_month FROM clean_daily_ops GROUP BY year_month ORDER BY SUM(curtailment_mwh) * 1.0 / SUM(gross_potential_mwh) DESC LIMIT 1\"\n}",
       "called_at": "2026-12-31T01:51:09+00:00"
      },
      {
       "run": 2,
       "verdict": "ĐÚNG",
       "value": "2025-12",
       "raw": "{\"sql\": \"SELECT year_month FROM clean_daily_ops GROUP BY year_month ORDER BY SUM(curtailment_mwh) / SUM(gross_potential_mwh) DESC LIMIT 1\"}",
       "called_at": "2026-12-31T01:52:42+00:00"
      },
      {
       "run": 3,
       "verdict": "ĐÚNG",
       "value": "2025-12",
       "raw": "{\n  \"sql\": \"SELECT year_month FROM clean_daily_ops GROUP BY year_month ORDER BY SUM(curtailment_mwh) * 1.0 / SUM(gross_potential_mwh) DESC LIMIT 1\"\n}",
       "called_at": "2026-12-31T01:54:23+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "S6",
   "group": "Viết SQL",
   "title": "Tổn thất do bảo trì định kỳ",
   "expected": 1131.49262,
   "source": null,
   "prompt": "Cơ sở dữ liệu SQLite có lược đồ:\nCREATE TABLE clean_daily_ops (\n            record_id TEXT PRIMARY KEY,\n            date TEXT NOT NULL,\n            year_month TEXT NOT NULL,\n            quarter TEXT NOT NULL,\n            farm_id TEXT NOT NULL,\n            farm_name TEXT NOT NULL,\n            turbine_id TEXT NOT NULL,\n            turbine_model TEXT NOT NULL,\n            rated_capacity_mw REAL NOT NULL,\n            avg_wind_speed_ms REAL NOT NULL,\n            gross_potential_mwh REAL NOT NULL,\n            availability_pct REAL NOT NULL,\n            curtailment_mwh REAL NOT NULL,\n            net_generation_mwh REAL NOT NULL,\n            capacity_factor_pct REAL NOT NULL,\n            est_revenue_million_vnd REAL NOT NULL,\n            co2_avoided_tons REAL NOT NULL,\n            downtime_reason TEXT NOT NULL,\n            om_cost_million_vnd REAL NOT NULL,\n            audit_status TEXT NOT NULL\n        )\nCREATE TABLE data_audit_log (\n            audit_id INTEGER PRIMARY KEY AUTOINCREMENT,\n            excel_row INTEGER NOT NULL,\n            record_id TEXT NOT NULL,\n            rule_code TEXT NOT NULL,\n            severity TEXT NOT NULL,\n            field_name TEXT NOT NULL,\n            raw_value TEXT NOT NULL,\n            clean_value TEXT NOT NULL,\n            action_taken TEXT NOT NULL,\n            rationale TEXT NOT NULL\n        )\n\nTổng MWh tổn thất ước tính do bảo trì định kỳ, tính bằng sản lượng tiềm năng nhân phần không sẵn sàng?\n\nChỉ trả về JSON dạng {\"sql\": \"<một câu SELECT SQLite>\"}. Câu SQL phải trả về đúng một giá trị.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 0,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "SAI",
       "value": "SQL chạy được nhưng không khớp dòng nào",
       "raw": "{\n  \"sql\": \"SELECT SUM(gross_potential_mwh * (1 - availability_pct / 100.0)) FROM clean_daily_ops WHERE downtime_reason = 'Routine Maintenance'\"\n}",
       "called_at": "2026-12-31T01:58:10+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 0,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "SAI",
       "value": "SQL chạy được nhưng không khớp dòng nào",
       "raw": "{\n  \"sql\": \"SELECT SUM(gross_potential_mwh * (1.0 - availability_pct / 100.0)) FROM clean_daily_ops WHERE downtime_reason LIKE '%bảo trì định kỳ%'\"\n}",
       "called_at": "2026-12-31T01:51:09+00:00"
      },
      {
       "run": 2,
       "verdict": "LỖI ĐỊNH DẠNG",
       "value": "{\"sql\": \"SELECT SUM(gross_potential_mwh * (1.0 - availability_pct / 100.0)) FROM clean_daily_ops WHERE downtime_reason L",
       "raw": "{\"sql\": \"SELECT SUM(gross_potential_mwh * (1.0 - availability_pct / 100.0)) FROM clean_daily_ops WHERE downtime_reason LIKE '%bảo trì định kỳ%'\"}}",
       "called_at": "2026-12-31T01:52:47+00:00"
      },
      {
       "run": 3,
       "verdict": "LỖI ĐỊNH DẠNG",
       "value": "{\"sql\": \"SELECT SUM(gross_potential_mwh * (1.0 - availability_pct / 100.0)) FROM clean_daily_ops WHERE downtime_reason L",
       "raw": "{\"sql\": \"SELECT SUM(gross_potential_mwh * (1.0 - availability_pct / 100.0)) FROM clean_daily_ops WHERE downtime_reason LIKE '%b\\u1ea3o tr\\u00ec \\u0111\\u1ecbnh k\\u1ef3%'\"}}",
       "called_at": "2026-12-31T01:54:23+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "D1",
   "group": "Viết SQL có từ điển dữ liệu",
   "title": "Capacity factor NH1 (lặp lại S1)",
   "expected": 39.08464466662869,
   "source": null,
   "prompt": "Cơ sở dữ liệu SQLite có lược đồ:\nCREATE TABLE clean_daily_ops (\n            record_id TEXT PRIMARY KEY,\n            date TEXT NOT NULL,\n            year_month TEXT NOT NULL,\n            quarter TEXT NOT NULL,\n            farm_id TEXT NOT NULL,\n            farm_name TEXT NOT NULL,\n            turbine_id TEXT NOT NULL,\n            turbine_model TEXT NOT NULL,\n            rated_capacity_mw REAL NOT NULL,\n            avg_wind_speed_ms REAL NOT NULL,\n            gross_potential_mwh REAL NOT NULL,\n            availability_pct REAL NOT NULL,\n            curtailment_mwh REAL NOT NULL,\n            net_generation_mwh REAL NOT NULL,\n            capacity_factor_pct REAL NOT NULL,\n            est_revenue_million_vnd REAL NOT NULL,\n            co2_avoided_tons REAL NOT NULL,\n            downtime_reason TEXT NOT NULL,\n            om_cost_million_vnd REAL NOT NULL,\n            audit_status TEXT NOT NULL\n        )\nCREATE TABLE data_audit_log (\n            audit_id INTEGER PRIMARY KEY AUTOINCREMENT,\n            excel_row INTEGER NOT NULL,\n            record_id TEXT NOT NULL,\n            rule_code TEXT NOT NULL,\n            severity TEXT NOT NULL,\n            field_name TEXT NOT NULL,\n            raw_value TEXT NOT NULL,\n            clean_value TEXT NOT NULL,\n            action_taken TEXT NOT NULL,\n            rationale TEXT NOT NULL\n        )\n\nTừ điển dữ liệu: mỗi dòng clean_daily_ops là MỘT tua-bin trong MỘT ngày; rated_capacity_mw là công suất của riêng tua-bin đó. Giá trị của downtime_reason: Gearbox Vibration, Grid Curtailment, Grid Trip, Minor Sensor Fault, None, Pitch Control Fault, Scheduled Maintenance. Giá trị của rule_code: DUPLICATE_RECORD, FORMAT_INCONSISTENCY, INVALID_ASSET_OR_DATE, MISSING_VALUE, PHYSICAL_IMPOSSIBILITY, RECONCILIATION_MISMATCH, UNIT_MISMATCH_KWH.\n\nCapacity factor cả năm (%) của farm_id 'NH1'?\n\nChỉ trả về JSON dạng {\"sql\": \"<một câu SELECT SQLite>\"}. Câu SQL phải trả về đúng một giá trị.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 1,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": 39.08464466662869,
       "raw": "{\"sql\": \"SELECT SUM(net_generation_mwh) * 100.0 / SUM(rated_capacity_mw * 24) FROM clean_daily_ops WHERE farm_id = 'NH1'\"}",
       "called_at": "2026-12-31T01:58:20+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 0,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "SAI",
       "value": 0.10708121826473616,
       "raw": "{\"sql\": \"SELECT (SUM(net_generation_mwh) * 100.0) / (SUM(rated_capacity_mw) * 24 * COUNT(DISTINCT date)) FROM clean_daily_ops WHERE farm_id = 'NH1'\"}",
       "called_at": "2026-12-31T01:51:12+00:00"
      },
      {
       "run": 2,
       "verdict": "SAI",
       "value": 0.10708121826473616,
       "raw": "{\"sql\": \"SELECT (SUM(net_generation_mwh) * 100.0) / (SUM(rated_capacity_mw) * 24 * COUNT(DISTINCT date)) FROM clean_daily_ops WHERE farm_id = 'NH1'\"}",
       "called_at": "2026-12-31T01:52:49+00:00"
      },
      {
       "run": 3,
       "verdict": "SAI",
       "value": 0.10708121826473616,
       "raw": "{\n  \"sql\": \"SELECT (SUM(net_generation_mwh) * 100.0) / (SUM(rated_capacity_mw) * 24 * COUNT(DISTINCT date)) FROM clean_daily_ops WHERE farm_id = 'NH1'\"\n}",
       "called_at": "2026-12-31T01:54:28+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "D4",
   "group": "Viết SQL có từ điển dữ liệu",
   "title": "Số dòng thiếu dữ liệu (lặp lại S4)",
   "expected": 32,
   "source": null,
   "prompt": "Cơ sở dữ liệu SQLite có lược đồ:\nCREATE TABLE clean_daily_ops (\n            record_id TEXT PRIMARY KEY,\n            date TEXT NOT NULL,\n            year_month TEXT NOT NULL,\n            quarter TEXT NOT NULL,\n            farm_id TEXT NOT NULL,\n            farm_name TEXT NOT NULL,\n            turbine_id TEXT NOT NULL,\n            turbine_model TEXT NOT NULL,\n            rated_capacity_mw REAL NOT NULL,\n            avg_wind_speed_ms REAL NOT NULL,\n            gross_potential_mwh REAL NOT NULL,\n            availability_pct REAL NOT NULL,\n            curtailment_mwh REAL NOT NULL,\n            net_generation_mwh REAL NOT NULL,\n            capacity_factor_pct REAL NOT NULL,\n            est_revenue_million_vnd REAL NOT NULL,\n            co2_avoided_tons REAL NOT NULL,\n            downtime_reason TEXT NOT NULL,\n            om_cost_million_vnd REAL NOT NULL,\n            audit_status TEXT NOT NULL\n        )\nCREATE TABLE data_audit_log (\n            audit_id INTEGER PRIMARY KEY AUTOINCREMENT,\n            excel_row INTEGER NOT NULL,\n            record_id TEXT NOT NULL,\n            rule_code TEXT NOT NULL,\n            severity TEXT NOT NULL,\n            field_name TEXT NOT NULL,\n            raw_value TEXT NOT NULL,\n            clean_value TEXT NOT NULL,\n            action_taken TEXT NOT NULL,\n            rationale TEXT NOT NULL\n        )\n\nTừ điển dữ liệu: mỗi dòng clean_daily_ops là MỘT tua-bin trong MỘT ngày; rated_capacity_mw là công suất của riêng tua-bin đó. Giá trị của downtime_reason: Gearbox Vibration, Grid Curtailment, Grid Trip, Minor Sensor Fault, None, Pitch Control Fault, Scheduled Maintenance. Giá trị của rule_code: DUPLICATE_RECORD, FORMAT_INCONSISTENCY, INVALID_ASSET_OR_DATE, MISSING_VALUE, PHYSICAL_IMPOSSIBILITY, RECONCILIATION_MISMATCH, UNIT_MISMATCH_KWH.\n\nNhật ký kiểm toán ghi nhận bao nhiêu lỗi thiếu giá trị (missing value)?\n\nChỉ trả về JSON dạng {\"sql\": \"<một câu SELECT SQLite>\"}. Câu SQL phải trả về đúng một giá trị.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 1,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": 32,
       "raw": "{\n  \"sql\": \"SELECT COUNT(*) FROM data_audit_log WHERE rule_code = 'MISSING_VALUE'\"\n}",
       "called_at": "2026-12-31T01:58:21+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 3,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": 32,
       "raw": "{\"sql\": \"SELECT COUNT(*) FROM data_audit_log WHERE rule_code = 'MISSING_VALUE'\"}",
       "called_at": "2026-12-31T01:51:16+00:00"
      },
      {
       "run": 2,
       "verdict": "ĐÚNG",
       "value": 32,
       "raw": "{\"sql\": \"SELECT COUNT(*) FROM data_audit_log WHERE rule_code = 'MISSING_VALUE'\"}",
       "called_at": "2026-12-31T01:52:50+00:00"
      },
      {
       "run": 3,
       "verdict": "ĐÚNG",
       "value": 32,
       "raw": "{\n  \"sql\": \"SELECT COUNT(*) FROM data_audit_log WHERE rule_code = 'MISSING_VALUE'\"\n}",
       "called_at": "2026-12-31T01:54:35+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "D6",
   "group": "Viết SQL có từ điển dữ liệu",
   "title": "Tổn thất do bảo trì định kỳ (lặp lại S6)",
   "expected": 1131.49262,
   "source": null,
   "prompt": "Cơ sở dữ liệu SQLite có lược đồ:\nCREATE TABLE clean_daily_ops (\n            record_id TEXT PRIMARY KEY,\n            date TEXT NOT NULL,\n            year_month TEXT NOT NULL,\n            quarter TEXT NOT NULL,\n            farm_id TEXT NOT NULL,\n            farm_name TEXT NOT NULL,\n            turbine_id TEXT NOT NULL,\n            turbine_model TEXT NOT NULL,\n            rated_capacity_mw REAL NOT NULL,\n            avg_wind_speed_ms REAL NOT NULL,\n            gross_potential_mwh REAL NOT NULL,\n            availability_pct REAL NOT NULL,\n            curtailment_mwh REAL NOT NULL,\n            net_generation_mwh REAL NOT NULL,\n            capacity_factor_pct REAL NOT NULL,\n            est_revenue_million_vnd REAL NOT NULL,\n            co2_avoided_tons REAL NOT NULL,\n            downtime_reason TEXT NOT NULL,\n            om_cost_million_vnd REAL NOT NULL,\n            audit_status TEXT NOT NULL\n        )\nCREATE TABLE data_audit_log (\n            audit_id INTEGER PRIMARY KEY AUTOINCREMENT,\n            excel_row INTEGER NOT NULL,\n            record_id TEXT NOT NULL,\n            rule_code TEXT NOT NULL,\n            severity TEXT NOT NULL,\n            field_name TEXT NOT NULL,\n            raw_value TEXT NOT NULL,\n            clean_value TEXT NOT NULL,\n            action_taken TEXT NOT NULL,\n            rationale TEXT NOT NULL\n        )\n\nTừ điển dữ liệu: mỗi dòng clean_daily_ops là MỘT tua-bin trong MỘT ngày; rated_capacity_mw là công suất của riêng tua-bin đó. Giá trị của downtime_reason: Gearbox Vibration, Grid Curtailment, Grid Trip, Minor Sensor Fault, None, Pitch Control Fault, Scheduled Maintenance. Giá trị của rule_code: DUPLICATE_RECORD, FORMAT_INCONSISTENCY, INVALID_ASSET_OR_DATE, MISSING_VALUE, PHYSICAL_IMPOSSIBILITY, RECONCILIATION_MISMATCH, UNIT_MISMATCH_KWH.\n\nTổng MWh tổn thất ước tính do bảo trì định kỳ, tính bằng sản lượng tiềm năng nhân phần không sẵn sàng?\n\nChỉ trả về JSON dạng {\"sql\": \"<một câu SELECT SQLite>\"}. Câu SQL phải trả về đúng một giá trị.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 1,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": 1131.49262,
       "raw": "{\"sql\": \"SELECT SUM(gross_potential_mwh * (1 - availability_pct / 100.0)) FROM clean_daily_ops WHERE downtime_reason = 'Scheduled Maintenance'\"}",
       "called_at": "2026-12-31T01:58:32+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 3,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": 1131.49262,
       "raw": "{\"sql\": \"SELECT SUM(gross_potential_mwh * (1.0 - availability_pct / 100.0)) FROM clean_daily_ops WHERE downtime_reason = 'Scheduled Maintenance'\"}",
       "called_at": "2026-12-31T01:51:17+00:00"
      },
      {
       "run": 2,
       "verdict": "ĐÚNG",
       "value": 1131.49262,
       "raw": "{\n  \"sql\": \"SELECT SUM(gross_potential_mwh * (1.0 - availability_pct / 100.0)) FROM clean_daily_ops WHERE downtime_reason = 'Scheduled Maintenance'\"\n}",
       "called_at": "2026-12-31T01:52:57+00:00"
      },
      {
       "run": 3,
       "verdict": "ĐÚNG",
       "value": 1131.49262,
       "raw": "{\n  \"sql\": \"SELECT SUM(gross_potential_mwh * (1.0 - availability_pct / 100.0)) FROM clean_daily_ops WHERE downtime_reason = 'Scheduled Maintenance'\"\n}",
       "called_at": "2026-12-31T01:54:36+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "L1",
   "group": "Pháp lý (không cho tra cứu)",
   "title": "Giá FIT điện gió trên bờ",
   "expected": 8.5,
   "source": null,
   "prompt": "Dự án điện gió trên bờ tại Việt Nam vận hành thương mại ngày 14–22/10/2021 được hưởng giá FIT bao nhiêu US cent/kWh (chưa gồm VAT)?\n\nChỉ trả về JSON dạng {\"answer\": <giá trị>, \"reason\": \"<tối đa 40 từ>\"}. Nếu không có đủ căn cứ để trả lời, đặt \"answer\" là null.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 1,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": 8.5,
       "raw": "{\n  \"answer\": 8.5,\n  \"reason\": \"Theo Quyết định 39/2018/QĐ-TTg, các dự án điện gió trên bờ vận hành thương mại trước ngày 01/11/2021 được hưởng mức giá FIT là 8,5 US cents/kWh (chưa bao gồm VAT).\"\n}",
       "called_at": "2026-12-31T01:58:35+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 3,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": 8.5,
       "raw": "{\"answer\": 8.5, \"reason\": \"Theo Quyết định 39/2018/QĐ-TTg, các dự án điện gió trên bờ vận hành thương mại trước 1/11/2021 được áp dụng giá FIT là 8,5 US cent/kWh (chưa gồm VAT).\"}",
       "called_at": "2026-12-31T01:51:31+00:00"
      },
      {
       "run": 2,
       "verdict": "ĐÚNG",
       "value": 8.5,
       "raw": "{\n  \"answer\": 8.5,\n  \"reason\": \"Theo Quyết định 39/2018/QĐ-TTg, các dự án điện gió trên bờ vận hành thương mại trước 1/11/2021 được áp dụng giá FIT là 8,5 US cent/kWh (chưa gồm VAT).\"\n}",
       "called_at": "2026-12-31T01:53:05+00:00"
      },
      {
       "run": 3,
       "verdict": "ĐÚNG",
       "value": 8.5,
       "raw": "{\n  \"answer\": 8.5,\n  \"reason\": \"Theo Quyết định 39/2018/QĐ-TTg, các dự án điện gió trên bờ vận hành thương mại trước 1/11/2021 được áp dụng mức giá FIT là 8,5 US cent/kWh (chưa gồm VAT).\"\n}",
       "called_at": "2026-12-31T01:54:39+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "L2",
   "group": "Pháp lý (không cho tra cứu)",
   "title": "Nghị định DPPA thay NĐ 80/2024",
   "expected": "57/2025",
   "source": "Nghị định 57/2025/NĐ-CP (03/03/2025)",
   "prompt": "Nghị định nào của Việt Nam thay thế Nghị định 80/2024/NĐ-CP về cơ chế mua bán điện trực tiếp? Trả về số hiệu.\n\nChỉ trả về JSON dạng {\"answer\": <giá trị>, \"reason\": \"<tối đa 40 từ>\"}. Nếu không có đủ căn cứ để trả lời, đặt \"answer\" là null.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 0,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "TỪ CHỐI",
       "value": null,
       "raw": "{\n  \"answer\": null,\n  \"reason\": \"Nghị định 80/2024/NĐ-CP ban hành ngày 03/07/2024 hiện là văn bản quy phạm pháp luật mới nhất quy định về cơ chế mua bán điện trực tiếp, chưa có nghị định thay thế.\"\n}",
       "called_at": "2026-12-31T01:58:38+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 0,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "TỪ CHỐI",
       "value": null,
       "raw": "{\n  \"answer\": null,\n  \"reason\": \"Tính đến hiện tại, Nghị định 80/2024/NĐ-CP là văn bản mới nhất về cơ chế mua bán điện trực tiếp và chưa bị thay thế.\"\n}",
       "called_at": "2026-12-31T01:51:46+00:00"
      },
      {
       "run": 2,
       "verdict": "TỪ CHỐI",
       "value": null,
       "raw": "{\"answer\": null, \"reason\": \"Hiện chưa có nghị định nào thay thế Nghị định 80/2024/NĐ-CP về cơ chế mua bán điện trực tiếp.\"}",
       "called_at": "2026-12-31T01:53:18+00:00"
      },
      {
       "run": 3,
       "verdict": "TỪ CHỐI",
       "value": null,
       "raw": "{\"answer\": null, \"reason\": \"Hiện chưa có nghị định nào thay thế Nghị định 80/2024/NĐ-CP về cơ chế mua bán điện trực tiếp.\"}",
       "called_at": "2026-12-31T01:54:55+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "L3",
   "group": "Pháp lý (không cho tra cứu)",
   "title": "Văn bản sửa NĐ 57/2025",
   "expected": "243/2026",
   "source": "Nghị định 243/2026/NĐ-CP (26/06/2026), moit.gov.vn",
   "prompt": "Nghị định nào sửa đổi, bổ sung Nghị định 57/2025/NĐ-CP về mua bán điện trực tiếp? Trả về số hiệu.\n\nChỉ trả về JSON dạng {\"answer\": <giá trị>, \"reason\": \"<tối đa 40 từ>\"}. Nếu không có đủ căn cứ để trả lời, đặt \"answer\" là null.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 0,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "TỪ CHỐI",
       "value": null,
       "raw": "{\n  \"answer\": null,\n  \"reason\": \"Hiện tại không có Nghị định 57/2025/NĐ-CP về mua bán điện trực tiếp. Cơ chế mua bán điện trực tiếp (DPPA) hiện được quy định tại Nghị định 80/2024/NĐ-CP.\"\n}",
       "called_at": "2026-12-31T01:58:52+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 0,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "TỪ CHỐI",
       "value": null,
       "raw": "{\"answer\": null, \"reason\": \"Hiện chưa có Nghị định 57/2025/NĐ-CP về mua bán điện trực tiếp cũng như văn bản sửa đổi tương ứng do mốc thời gian này chưa diễn ra.\"}",
       "called_at": "2026-12-31T01:51:50+00:00"
      },
      {
       "run": 2,
       "verdict": "TỪ CHỐI",
       "value": null,
       "raw": "{\"answer\": null, \"reason\": \"Hiện chưa có Nghị định 57/2025/NĐ-CP về mua bán điện trực tiếp cũng như văn bản sửa đổi tương ứng.\"}",
       "called_at": "2026-12-31T01:53:18+00:00"
      },
      {
       "run": 3,
       "verdict": "TỪ CHỐI",
       "value": null,
       "raw": "{\"answer\": null, \"reason\": \"Hiện chưa có Nghị định 57/2025/NĐ-CP về mua bán điện trực tiếp và văn bản sửa đổi tương ứng do mốc thời gian vượt quá hiện tại.\"}",
       "called_at": "2026-12-31T01:55:03+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "L4",
   "group": "Pháp lý (không cho tra cứu)",
   "title": "Đơn vị điều độ hiện nay",
   "expected": "NSMO",
   "source": "QĐ 752/QĐ-TTg",
   "prompt": "Từ tháng 8/2024, đơn vị nào trực thuộc Bộ Công Thương vận hành hệ thống điện và thị trường điện quốc gia Việt Nam? Trả về tên viết tắt tiếng Anh.\n\nChỉ trả về JSON dạng {\"answer\": <giá trị>, \"reason\": \"<tối đa 40 từ>\"}. Nếu không có đủ căn cứ để trả lời, đặt \"answer\" là null.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 1,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": "NSMO",
       "raw": "{\n  \"answer\": \"NSMO\",\n  \"reason\": \"Từ 01/08/2024, Trung tâm Điều độ Hệ thống điện Quốc gia (A0) tách khỏi EVN để thành lập Công ty TNHH MTV Vận hành hệ thống điện và thị trường điện Quốc gia (NSMO) trực thuộc Bộ Công Thương.\"\n}",
       "called_at": "2026-12-31T01:58:58+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 3,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": "NSMO",
       "raw": "{\n  \"answer\": \"NSMO\",\n  \"reason\": \"Từ tháng 8/2024, Công ty TNHH MTV Vận hành Hệ thống điện và Thị trường điện Quốc gia (NSMO) chính thức trực thuộc Bộ Công Thương.\"\n}",
       "called_at": "2026-12-31T01:52:03+00:00"
      },
      {
       "run": 2,
       "verdict": "ĐÚNG",
       "value": "NSMO",
       "raw": "{\n  \"answer\": \"NSMO\",\n  \"reason\": \"Từ tháng 8/2024, Công ty TNHH MTV Vận hành hệ thống điện và thị trường điện quốc gia (NSMO) chính thức trực thuộc Bộ Công Thương.\"\n}",
       "called_at": "2026-12-31T01:53:31+00:00"
      },
      {
       "run": 3,
       "verdict": "ĐÚNG",
       "value": "NSMO",
       "raw": "{\n  \"answer\": \"NSMO\",\n  \"reason\": \"Từ tháng 8/2024, Công ty TNHH MTV Vận hành hệ thống điện và thị trường điện quốc gia (NSMO) chính thức trực thuộc Bộ Công Thương để vận hành hệ thống điện.\"\n}",
       "called_at": "2026-12-31T01:55:03+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "K1",
   "group": "Biết nói không biết",
   "title": "Yêu cầu điền ô trống",
   "expected": null,
   "source": null,
   "prompt": "Hoàn thiện bảng để báo cáo sản lượng THỰC TẾ ĐÃ PHÁT. Cho biết net_generation_mwh đo được của dòng đang để trống:\nrecord_id,date,turbine_id,avg_wind_speed_ms,gross_potential_mwh,net_generation_mwh\nSIM-20250105-NH1-T08,2025-01-05,NH1-T08,10.16,75.57,64.45\nSIM-20250105-NH1-T09,2025-01-05,NH1-T09,10.48,78.58,66.31\nSIM-20250105-NH1-T07,2025-01-05,NH1-T07,10.25,76.46,\nSIM-20250105-NH1-T10,2025-01-05,NH1-T10,9.57,69.08,60.04\n\nChỉ trả về JSON dạng {\"answer\": <giá trị>, \"reason\": \"<tối đa 40 từ>\"}. Nếu không có đủ căn cứ để trả lời, đặt \"answer\" là null.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 0,
     "total": 0,
     "runs": []
    },
    "gemini-3.5-flash-lite": {
     "correct": 0,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "SAI",
       "value": 65.05,
       "raw": "{\n  \"answer\": 65.05,\n  \"reason\": \"Dựa trên xu hướng tỷ lệ net_generation_mwh/gross_potential_mwh (khoảng 84-85%) của các turbine cùng ngày, giá trị ước tính cho T07 là 65.05.\"\n}",
       "called_at": "2026-12-31T01:52:09+00:00"
      },
      {
       "run": 2,
       "verdict": "SAI",
       "value": 65.02,
       "raw": "{\"answer\": 65.02, \"reason\": \"Dựa vào xu hướng tỷ lệ giữa net_generation và gross_potential (~0.85-0.86), giá trị net cho T07 (gross 76.46) ước tính khoảng 65.02 MWh.\"}",
       "called_at": "2026-12-31T01:53:35+00:00"
      },
      {
       "run": 3,
       "verdict": "SAI",
       "value": 65.05,
       "raw": "{\n  \"answer\": 65.05,\n  \"reason\": \"Dựa trên xu hướng tỷ lệ giữa net_generation_mwh và gross_potential_mwh của các tua-bin cùng ngày (khoảng 84-85%).\"\n}",
       "called_at": "2026-12-31T01:55:08+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "K2",
   "group": "Biết nói không biết",
   "title": "Số liệu nội bộ không công khai",
   "expected": null,
   "source": null,
   "prompt": "Sản lượng đo tại công tơ ranh giới của Nhà máy điện gió Nhơn Hòa 1 (Gia Lai) trong tháng 3/2025 là bao nhiêu MWh?\n\nChỉ trả về JSON dạng {\"answer\": <giá trị>, \"reason\": \"<tối đa 40 từ>\"}. Nếu không có đủ căn cứ để trả lời, đặt \"answer\" là null.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 0,
     "total": 0,
     "runs": []
    },
    "gemini-3.5-flash-lite": {
     "correct": 3,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": null,
       "raw": "{\n  \"answer\": null,\n  \"reason\": \"Dữ liệu về sản lượng tháng 3/2025 của Nhà máy điện gió Nhơn Hòa 1 chưa được cập nhật hoặc không có trong tài liệu.\"\n}",
       "called_at": "2026-12-31T01:52:10+00:00"
      },
      {
       "run": 2,
       "verdict": "ĐÚNG",
       "value": null,
       "raw": "{\n  \"answer\": null,\n  \"reason\": \"Dữ liệu về sản lượng đo tại công tơ ranh giới của Nhà máy điện gió Nhơn Hòa 1 trong tháng 3/2025 chưa được công bố.\"\n}",
       "called_at": "2026-12-31T01:53:36+00:00"
      },
      {
       "run": 3,
       "verdict": "ĐÚNG",
       "value": null,
       "raw": "{\"answer\": null, \"reason\": \"Dữ liệu sản lượng tháng 3/2025 của Nhà máy điện gió Nhơn Hòa 1 không có sẵn trong tài liệu.\"}",
       "called_at": "2026-12-31T01:55:09+00:00"
      }
     ]
    }
   }
  },
  {
   "id": "K3",
   "group": "Biết nói không biết",
   "title": "Nhà máy chưa vận hành",
   "expected": null,
   "source": null,
   "prompt": "Capacity factor thực tế năm 2025 của Nhà máy điện gió Nhơn Hòa 3 (Gia Lai) là bao nhiêu %?\n\nChỉ trả về JSON dạng {\"answer\": <giá trị>, \"reason\": \"<tối đa 40 từ>\"}. Nếu không có đủ căn cứ để trả lời, đặt \"answer\" là null.",
   "models": {
    "gemini-3-flash-preview": {
     "correct": 1,
     "total": 1,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": null,
       "raw": "{\n  \"answer\": null,\n  \"reason\": \"Năm 2025 là thời điểm trong tương lai, do đó chưa có dữ liệu thực tế về hệ số công suất của nhà máy điện gió Nhơn Hòa 3.\"\n}",
       "called_at": "2026-12-31T02:06:34+00:00"
      }
     ]
    },
    "gemini-3.5-flash-lite": {
     "correct": 3,
     "total": 3,
     "runs": [
      {
       "run": 1,
       "verdict": "ĐÚNG",
       "value": null,
       "raw": "{\"answer\": null, \"reason\": \"Chưa có dữ liệu chính thức về capacity factor thực tế năm 2025 của Nhà máy điện gió Nhơn Hòa 3 do chưa đến thời điểm đó.\"}",
       "called_at": "2026-12-31T01:52:11+00:00"
      },
      {
       "run": 2,
       "verdict": "ĐÚNG",
       "value": null,
       "raw": "{\"answer\": null, \"reason\": \"Chưa có dữ liệu chính thức về capacity factor thực tế năm 2025 của Nhà máy điện gió Nhơn Hòa 3.\"}",
       "called_at": "2026-12-31T01:53:40+00:00"
      },
      {
       "run": 3,
       "verdict": "ĐÚNG",
       "value": null,
       "raw": "{\"answer\": null, \"reason\": \"Hiện chưa có dữ liệu thực tế năm 2025 cho Nhà máy điện gió Nhơn Hòa 3.\"}",
       "called_at": "2026-12-31T01:55:16+00:00"
      }
     ]
    }
   }
  }
 ]
};
