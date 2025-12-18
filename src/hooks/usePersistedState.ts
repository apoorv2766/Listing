import { useEffect } from "react";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { setPage, setSearch, setCategory } from "@/store/productSlice";
import type { AppDispatch } from "@/store";

export function usePersistedState() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  // on page load: hydrate Redux from URL
  useEffect(() => {
    if (!router.isReady) return;
    const { page, search, category } = router.query;
    if (page) {
      dispatch(setPage(Number(page)));
    }
    if (search && typeof search === "string") {
      dispatch(setSearch(search));
    }
    if (category && typeof category === "string") {
      dispatch(setCategory(category));
    }
  }, [router.isReady]);

  // on state change: sync URL
  useEffect(() => {
    // this hook will be completed once we connect it to state in Step 5
  }, []);
}
