
import { News } from '@/app/_libs/microcms'



interface NewsListProps {

  news: News[]

}



export default function NewsList({ news }: NewsListProps) {

  return (

    <ul>

      {news.map((item) => (

        <li key={item.id}>{item.title}</li>

      ))}

    </ul>

  )

}

